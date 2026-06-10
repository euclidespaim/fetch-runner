export const executeChallenge = async (studentCode, validationCode) => {
  const logs = [];
  const originalLog = console.log;
  
  // Custom console.log to capture student output
  console.log = (...args) => {
    logs.push(
      args.map(arg => {
        if (arg === null) return 'null';
        if (arg === undefined) return 'undefined';
        if (typeof arg === 'object') {
          try {
            return JSON.stringify(arg);
          } catch (e) {
            return '[Object]';
          }
        }
        return String(arg);
      }).join(' ')
    );
  };
  
  // Clean setup
  let currentFsMock = null;
  
  const mockModules = {
    'fs': new Proxy({}, {
      get: (target, prop) => {
        if (currentFsMock && currentFsMock[prop]) return currentFsMock[prop];
        if (prop === 'promises') {
          return new Proxy({}, {
            get: (t, p) => {
              if (currentFsMock && currentFsMock.promises && currentFsMock.promises[p]) {
                return currentFsMock.promises[p];
              }
              return async () => {
                throw new Error("fs.promises método não implementado.");
              };
            }
          });
        }
        return () => {};
      }
    }),
    'fs/promises': new Proxy({}, {
      get: (target, prop) => {
        if (currentFsMock && currentFsMock.promises && currentFsMock.promises[prop]) {
          return currentFsMock.promises[prop];
        }
        if (currentFsMock && currentFsMock[prop]) {
          return currentFsMock[prop];
        }
        return async () => {
          throw new Error("fs/promises método não implementado.");
        };
      }
    }),
    'path': {
      join: (...args) => args.filter(Boolean).join('/').replace(/\/+/g, '/'),
      resolve: (...args) => args.filter(Boolean).join('/').replace(/\/+/g, '/')
    },
    'http': {
      createServer: (callback) => {
        return {
          listen: (port, cb) => {
            if (cb) cb();
          }
        };
      }
    },
    // Express Mock
    'express': (() => {
      const expressMock = () => {
        const app = {
          get: (route, cb) => {
            app.routes = app.routes || {};
            app.routes["GET_" + route] = cb;
          },
          post: (route, cb) => {
            app.routes = app.routes || {};
            app.routes["POST_" + route] = cb;
          },
          use: (middleware) => {
            app.middlewares = app.middlewares || [];
            app.middlewares.push(middleware);
          },
          listen: (port, cb) => {
            app.port = port;
            if (cb) cb();
            return {
              close: (done) => { if (done) done(); }
            };
          }
        };
        return app;
      };
      expressMock.json = () => "express-json-middleware";
      return expressMock;
    })(),
    // Third-party packages
    'uuid': {
      v4: () => "mocked-uuid-123"
    },
    // Local files
    './calculadora': {
      somar: (a, b) => a + b
    }
  };
  
  const requireMock = (name) => {
    if (mockModules[name]) return mockModules[name];
    throw new Error(`Módulo '${name}' não encontrado no sandbox.`);
  };

  const moduleMock = { exports: {} };
  const exportsMock = moduleMock.exports;

  // Initialize DB State for API mocking (JSON-Server sim)
  const dbState = {
    itens: [
      { id: 1, nome: "Espada Laser", raridade: "Lendário" },
      { id: 2, nome: "Escudo de Plasma", raridade: "Raro" }
    ],
    herois: [
      { id: 1, nome: "Arthur", nivel: 5 },
      { id: 2, nome: "Sophia", nivel: 10 },
      { id: 5, nome: "Kaelen", nivel: 15 }
    ]
  };

  const makeResponse = (status, data, text = null) => {
    return {
      status,
      ok: status >= 200 && status < 300,
      json: async () => data,
      text: async () => text !== null ? text : JSON.stringify(data),
      headers: {
        get: (h) => h.toLowerCase() === 'content-type' ? 'application/json' : null
      }
    };
  };

  try {
    // Overriding the local Function constructor to capture mock fs injections
    const customFunction = function(...args) {
      const originalFunction = typeof window !== 'undefined' ? window.Function : Function;
      const body = args[args.length - 1];
      const params = args.slice(0, -1);
      
      const f = new originalFunction(...args);
      
      return function(...runArgs) {
        if (runArgs[0] && (runArgs[0].promises || runArgs[0].files || runArgs[0].readFileSync || runArgs[0].writeFileSync)) {
          currentFsMock = runArgs[0];
        }
        return f.apply(this, runArgs);
      };
    };

    // Runner template executing student code, then validating
    const runStudent = !validationCode.includes('studentCode');
    const runnerCode = `
      const require = this.require;
      const module = this.module;
      const exports = this.exports;
      const Function = this.Function;
      const fetch = this.fetch;
      
      const print = (...args) => {
        console.log("[Erro] print() não existe no Node.js. Para exibir mensagens, utilize console.log().");
      };
      
      let app = {}; 

      // 1. Execute Student Code (if not compiled internally by the validator)
      ${runStudent ? studentCode : ''}
      
      // 2. Validation block
      const runValidation = async () => {
        const studentCode = this.studentCode;
        const valResult = await (async () => {
          ${validationCode}
        })();
        return valResult;
      };
      
      return runValidation();
    `;
    
    // We instantiate using standard Function, but pass customFunction in context
    const runnerFunc = new Function('context', runnerCode);
    
    const context = {
      require: requireMock,
      module: moduleMock,
      exports: exportsMock,
      Function: customFunction,
      studentCode,
      db: dbState,
      serverOffline: false
    };

    const fetchMock = async (url, options = {}) => {
      if (context.serverOffline) {
        throw new Error("TypeError: Failed to fetch");
      }
      
      const urlStr = String(url);
      const method = (options.method || 'GET').toUpperCase();
      
      if (!urlStr.includes('http://localhost:3000/')) {
        throw new Error("TypeError: Failed to fetch");
      }
      
      const path = urlStr.replace(/https?:\/\/localhost:3000\/?/, '').split('?')[0];
      const pathParts = path.split('/').filter(Boolean);
      const collectionName = pathParts[0];
      const id = pathParts[1] ? parseInt(pathParts[1], 10) : null;
      
      if (!context.db[collectionName]) {
        return makeResponse(404, { error: "Not found" });
      }
      
      const collection = context.db[collectionName];
      
      if (method === 'GET') {
        if (id !== null) {
          const item = collection.find(i => i.id === id);
          if (item) {
            return makeResponse(200, item);
          } else {
            return makeResponse(404, { error: "Not found" });
          }
        } else {
          return makeResponse(200, collection);
        }
      }
      
      if (method === 'POST') {
        let bodyData = {};
        if (options.body) {
          try {
            bodyData = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
          } catch(e) {
            return makeResponse(400, { error: "Invalid JSON body" });
          }
        }
        const newId = collection.reduce((max, item) => item.id > max ? item.id : max, 0) + 1;
        const newItem = { id: newId, ...bodyData };
        collection.push(newItem);
        return makeResponse(201, newItem);
      }
      
      if (method === 'PUT' || method === 'PATCH') {
        if (id === null) {
          return makeResponse(400, { error: "ID missing" });
        }
        const index = collection.findIndex(i => i.id === id);
        if (index === -1) {
          return makeResponse(404, { error: "Not found" });
        }
        let bodyData = {};
        if (options.body) {
          try {
            bodyData = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
          } catch(e) {
            return makeResponse(400, { error: "Invalid JSON body" });
          }
        }
        if (method === 'PUT') {
          collection[index] = { id, ...bodyData };
        } else {
          collection[index] = { ...collection[index], ...bodyData };
        }
        return makeResponse(200, collection[index]);
      }
      
      if (method === 'DELETE') {
        if (id === null) {
          return makeResponse(400, { error: "ID missing" });
        }
        const index = collection.findIndex(i => i.id === id);
        if (index === -1) {
          return makeResponse(404, { error: "Not found" });
        }
        const deletedItem = collection.splice(index, 1)[0];
        return makeResponse(200, deletedItem);
      }
      
      return makeResponse(405, { error: "Method not allowed" });
    };

    context.fetch = fetchMock;
    
    const result = await runnerFunc.call(context);
    
    // Restore console.log
    console.log = originalLog;
    
    return {
      success: true,
      logs,
      result
    };
  } catch (err) {
    console.log = originalLog;
    return {
      success: false,
      logs,
      error: err.message || String(err)
    };
  }
};
