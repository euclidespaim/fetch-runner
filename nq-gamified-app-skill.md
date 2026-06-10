# Skill: Gamified Learning Application (Backend-JS Architecture)

This skill provides the comprehensive architectural recipe, visual tokens, layout algorithms, and sandboxing engine to build and replicate gamified, board-game-style learning web applications for any software development discipline (e.g., Python, SQL, HTML, CSS).

---

## 🎨 1. Cyberpunk Neon Design System (CSS Tokens)

To replicate the visual identity, implement these exact CSS variables and styling classes:

```css
:root {
  /* Colors */
  --bg-dark-deep: #08090f;
  --bg-dark-card: #111322;
  --bg-dark-hover: #1a1c31;
  --neon-cyan: #00f0ff;
  --neon-purple: #bd00ff;
  --neon-pink: #ff007f;
  --neon-green: #39ff14;
  --neon-yellow: #ffe600;
  
  /* Glowing Shadows */
  --glow-cyan: 0 0 10px rgba(0, 240, 255, 0.4), 0 0 2px rgba(0, 240, 255, 0.8);
  --glow-purple: 0 0 10px rgba(189, 0, 255, 0.4), 0 0 2px rgba(189, 0, 255, 0.8);
  --glow-pink: 0 0 10px rgba(255, 0, 127, 0.4), 0 0 2px rgba(255, 0, 127, 0.8);
  --glow-green: 0 0 10px rgba(57, 255, 20, 0.4), 0 0 2px rgba(57, 255, 20, 0.8);
  
  /* Typography */
  --font-sans: 'Outfit', sans-serif;
  --font-mono: 'Fira Code', monospace;
}

/* Glassmorphic Cyber Card */
.cyber-card {
  background: var(--bg-dark-card);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
  position: relative;
  overflow: hidden;
}
.cyber-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 4px; height: 100%;
  background: linear-gradient(180deg, var(--neon-cyan), var(--neon-purple));
}
```

---

## 🗺️ 2. Sinuous Serpentine Trail Map (Layout Algorithm)

To lay out learning phases in a winding vertical serpentine path (like Duolingo) where nodes never sit side-by-side on the same row, assign each node to its own row and alternate their columns.

Use a 3-column CSS Grid:
- **Rows**: Each node index `index` maps to row `index + 1`.
- **Columns**: The column oscillates in a pattern of 4 steps: `1 -> 2 -> 3 -> 2 -> 1 -> 2 -> 3 -> 2 ...`

```javascript
// Helper to get column index for vertical serpentine trail (1 = Left, 2 = Center, 3 = Right)
const getColIndex = (index) => {
  const mod = index % 4;
  if (mod === 0) return 1;
  if (mod === 1 || mod === 3) return 2;
  return 3;
};

// Grid style for each node
const nodeGridStyle = {
  gridRow: index + 1,
  gridColumn: getColIndex(index),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  position: 'relative'
};
```

### SVG Path Connecting Lines
To draw smooth, harmonic connecting lines representing footprints/steps between nodes dynamically, use cubic Bezier curves (`C`) with vertical entry and exit tangents. To prevent circular dots from getting stretched or distorted and to bypass browser issues with percentage units in path coordinates, track the pixel dimensions of the grid container via a ResizeObserver:

```javascript
// React hook setup for dimension tracking
const gridRef = useRef(null);
const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

useEffect(() => {
  const updateDimensions = () => {
    if (gridRef.current) {
      setDimensions({
        width: gridRef.current.offsetWidth,
        height: gridRef.current.offsetHeight
      });
    }
  };
  updateDimensions();
  if (typeof ResizeObserver !== 'undefined' && gridRef.current) {
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }
}, [levelPhases]);

// Path generation using tracked pixel dimensions
const getSvgPath = () => {
  let pathData = "";
  const { width, height } = dimensions;
  if (width === 0 || height === 0) return pathData;

  levelPhases.forEach((phase, index) => {
    const rowIndex = index;
    const colIndex = getColIndex(index);
    
    const x = ((colIndex - 0.5) / 3) * width;
    const y = ((rowIndex + 0.5) / numRows) * height;
    
    if (index === 0) {
      pathData += `M ${x} ${y}`;
    } else {
      const prevRowIndex = index - 1;
      const prevColIndex = getColIndex(index - 1);
      const prevX = ((prevColIndex - 0.5) / 3) * width;
      const prevY = ((prevRowIndex + 0.5) / numRows) * height;
      
      const midY = (prevY + y) / 2;
      pathData += ` C ${prevX} ${midY}, ${x} ${midY}, ${x} ${y}`;
    }
  });
  return pathData;
};
```

Render three layered `<path>` overlays inside the absolute positioned `<svg>` elements that stretch across the grid:
```html
<div ref={gridRef} className="trail-map-grid" style={{ position: 'relative' }}>
  {levelPhases.length > 0 && dimensions.width > 0 && (
    <svg className="trail-line-svg" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
      {/* 1. Base wider glowing track */}
      <path d={getSvgPath()} fill="none" stroke="rgba(189, 0, 255, 0.08)" strokeWidth="14" strokeLinecap="round" />
      {/* 2. Thin guide line */}
      <path d={getSvgPath()} fill="none" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="4" strokeLinecap="round" />
      {/* 3. Glowing round footprints / steps */}
      <path d={getSvgPath()} fill="none" stroke="var(--neon-cyan)" strokeWidth="8" strokeDasharray="0 24" strokeLinecap="round" style={{ opacity: 0.9, filter: 'drop-shadow(0 0 3px var(--neon-cyan))' }} />
    </svg>
  )}
  ...
</div>
```

---

## 📦 3. Safe Client-Side Execution Sandbox (Code Running Engine & Fetch Interception)

To validate client-side API calls and simulated REST backend communications entirely in the browser without server execution dependencies:

1. **Global Interception**: Capture `console.log` lines to display them in the terminal logs array.
2. **Fetch API Interception**:
   - Inject a custom `fetch(url, options)` function into the wrapper context (`const fetch = this.fetch`).
   - Intercept requests targeting `http://localhost:3000/` and route them to a simulated, in-memory object database `dbState`.
   - Support full RESTful HTTP operations: `GET` (collection or resource by ID), `POST` (create with body parsing), `PUT`/`PATCH` (replace/modify), and `DELETE` (removal).
   - Return simulated `Response` objects exposing `.status`, `.ok`, `.json()`, `.text()`, and headers.
   - Support a `serverOffline` flag controlled by validations to test network resilience (`try/catch`).
3. **Execution isolated in Function**:
   - Wrap the student's code and validation assertions inside an async function compiled dynamically:
     ```javascript
     const runnerCode = `
       const require = this.require;
       const module = this.module;
       const exports = this.exports;
       const Function = this.Function;
       
       let app = {}; // for express bypass checks
       
       // Student code
       ${studentCode}
       
       // Validation assertions
       ${validationCode}
     `;
     ```

---

## 🎮 4. Gamification State Model

Maintain states in a central React Context (`GameContext`) and persist in `localStorage`:
- `xp`: incremented on solving subphases, calculated dynamically based on attempt counts.
- `streak`: active day count, checked by comparing last login timestamp against calendar dates.
- `completedSubphases`: list of solved keys (`phaseId-subphaseKey`). A phase is completed when keys `a`, `b`, and `c` are present.
- `developerMode`: boolean bypass. If `true`, overrides all level and phase unlock guards (`isPhaseUnlocked = () => true`), enabling instant sandbox navigation.
- `unlockedBadges`: achievement flags granted when specific collections of subphases are cleared.

### Subphase Scoring & Attempt Discounts
XP is awarded dynamically upon completion of each subphase based on the number of attempts:
- **Subphase A (Multiple Choice)**: Max 50 XP.
  - 1st attempt: 50 XP
  - 2nd attempt: 30 XP
  - 3rd or subsequent: 0 XP (the student advances but receives no XP).
- **Subphase B (Fill-in-the-blanks)**: Max 50 XP.
  - 1st attempt: 50 XP
  - 2nd attempt: 35 XP
  - 3rd attempt: 20 XP
  - 4th or subsequent: 0 XP.
- **Subphase C (Coding Challenge)**: Max 100 XP.
  - 1st attempt: 100 XP
  - 2nd attempt: 75 XP
  - 3rd attempt: 50 XP
  - 4th attempt: 25 XP
  - 5th or subsequent: 0 XP.

### Retry Mechanics
Upon failure, the application shows an error modal with a **"Tentar Novamente"** button. Clicking this button (or closing the modal) resets the active subphase states locally (clearing selected options or highlighting red inputs) so the student can submit a corrected answer immediately in that subphase, without resetting the entire phase or going back to Subphase A.

---

## ⚡ 5. Sensory Feedback (Incorrect Submissions)

To heighten student engagement and provide immediate, tactile feedback upon an incorrect submission (failed quiz, wrong blanks, or unit test error):

1. **CSS Shake Animation**: Temporarily apply a `.shake-effect` class to the challenge box that translates the viewport back and forth:
   ```css
   @keyframes shake {
     0%, 100% { transform: translateX(0); }
     10%, 30%, 50%, 70%, 90% { transform: translateX(-6px); }
     20%, 40%, 60%, 80% { transform: translateX(6px); }
   }
   .shake-effect {
     animation: shake 0.4s ease-in-out;
     border-color: var(--neon-pink) !important;
     box-shadow: var(--glow-pink) !important;
   }
   ```
2. **Tactile Vibration**: Invoke the browser's vibration API to trigger physical device feedback:
   ```javascript
   if (navigator.vibrate) {
     navigator.vibrate(200); // 200ms tactile pulse
   }
   ```
3. **Repeated Submissions Reset**: To ensure consecutive wrong answers consistently re-trigger the shake animation and vibration, reset the shaking class to `false` and restart it on the next frame (using `setTimeout` of 20ms) and clear active cleanup timers:
   ```javascript
   const triggerShake = () => {
     if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
     setIsShaking(false);
     if (navigator.vibrate) navigator.vibrate(200);
     setTimeout(() => {
       setIsShaking(true);
       shakeTimeoutRef.current = setTimeout(() => {
         setIsShaking(false);
       }, 450);
     }, 20);
   };
   ```
