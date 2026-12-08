
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>محرر حركة خفيف - Light Motion Lite</title>
  <style>
    :root {
      --bg: #0f1117;
      --panel: #181b24;
      --panel-2: #222634;
      --text: #f3f5f9;
      --muted: #9aa2b8;
      --accent: #6c63ff;
      --accent-hover: #584ef0;
      --danger: #ef4444;
      --border: #2c3142;
    }

    * {
      box-sizing: border-box;
      user-select: none;
    }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif;
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
    }

    header {
      background: var(--panel);
      border-bottom: 1px solid var(--border);
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .brand {
      font-weight: 700;
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .toolbar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    button, select, input[type="color"] {
      background: var(--panel-2);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 12px;
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
    }

    button:hover {
      background: #2b3042;
    }

    button:active {
      transform: scale(0.98);
    }

    button.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;
      font-weight: 600;
    }

    button.primary:hover {
      background: var(--accent-hover);
    }

    button.danger {
      background: rgba(239, 68, 68, 0.15);
      border-color: rgba(239, 68, 68, 0.4);
      color: #fca5a5;
    }

    .workspace {
      display: grid;
      grid-template-columns: 220px 1fr 270px;
      flex: 1;
      min-height: 0;
    }

    .sidebar, .inspector {
      background: var(--panel);
      border-inline-start: 1px solid var(--border);
      border-inline-end: 1px solid var(--border);
      padding: 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .section-title {
      font-size: 12px;
      color: var(--muted);
      font-weight: 700;
      margin-bottom: 4px;
    }

    .layer-item {
      background: var(--panel-2);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 13px;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .layer-item.active {
      border-color: var(--accent);
      background: rgba(108, 99, 255, 0.16);
    }

    .stage-area {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px;
      overflow: hidden;
      position: relative;
    }

    .canvas-box {
      width: 640px;
      height: 360px;
      max-width: 100%;
      max-height: 100%;
      aspect-ratio: 16 / 9;
      background: #07080c;
      border: 1px solid var(--border);
      border-radius: 12px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
    }

    .node {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: center center;
      cursor: grab;
      display: flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
    }

    .node.selected {
      outline: 2px dashed #8b84ff;
      outline-offset: 2px;
    }

    .prop-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
    }

    .prop-header {
      display: flex;
      justify-content: space-between;
      color: var(--muted);
    }

    input[type="range"] {
      width: 100%;
      accent-color: var(--accent);
      cursor: pointer;
    }

    input[type="text"] {
      width: 100%;
      background: var(--panel-2);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 6px 8px;
      font-size: 13px;
    }

    .timeline {
      background: var(--panel);
      border-top: 1px solid var(--border);
      padding: 10px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .transport {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .time-badge {
      font-variant-numeric: tabular-nums;
      font-size: 13px;
      color: var(--muted);
      min-width: 110px;
    }

    .kf-list {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      min-height: 24px;
    }

    .kf-chip {
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(108, 99, 255, 0.2);
      border: 1px solid var(--accent);
      color: #d6d3ff;
      cursor: pointer;
    }

    @media (max-width: 900px) {
      .workspace {
        grid-template-columns: 1fr;
        grid-template-rows: auto 260px auto;
        overflow-y: auto;
      }
      body {
        overflow: auto;
        height: auto;
      }
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">⚡ Light Motion Lite</div>
    <div class="toolbar">
      <button id="addRectBtn">+ مربع</button>
      <button id="addCircleBtn">+ دائرة</button>
      <button id="addTextBtn">+ نص</button>
      <button id="deleteLayerBtn" class="danger">حذف الطبقة</button>
      <button id="exportBtn">حفظ JSON</button>
      <button id="importBtn">فتح JSON</button>
      <input type="file" id="importFile" accept=".json,application/json" hidden />
    </div>
  </header>

  <main class="workspace">
    <aside class="sidebar">
      <div class="section-title">الطبقات (Layers)</div>
      <div id="layersList"></div>
    </aside>

    <section class="stage-area">
      <div id="canvas" class="canvas-box"></div>
    </section>

    <aside class="inspector">
      <div class="section-title">خصائص الطبقة والإطارات المفتاحية</div>

      <div id="textRow" class="prop-row" style="display:none;">
        <div class="prop-header"><span>النص</span></div>
        <input type="text" id="propText" value="مرحباً" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>اللون</span></div>
        <input type="color" id="propColor" value="#6c63ff" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>الموضع X</span><span id="valX">270</span></div>
        <input type="range" id="propX" min="0" max="640" step="1" value="270" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>الموضع Y</span><span id="valY">130</span></div>
        <input type="range" id="propY" min="0" max="360" step="1" value="130" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>الحجم (Scale)</span><span id="valScale">1.00</span></div>
        <input type="range" id="propScale" min="0.2" max="2.5" step="0.01" value="1" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>الدوران (Rotation)</span><span id="valRot">0°</span></div>
        <input type="range" id="propRot" min="-180" max="180" step="1" value="0" />
      </div>

      <div class="prop-row">
        <div class="prop-header"><span>الشفافية (Opacity)</span><span id="valOpacity">1.00</span></div>
        <input type="range" id="propOpacity" min="0" max="1" step="0.01" value="1" />
      </div>

      <button id="addKeyframeBtn" class="primary">◆ إضافة / تحديث إطار مفتاحي</button>
      <button id="removeKeyframeBtn">حذف إطار الإطار الحالي</button>
    </aside>
  </main>

  <section class="timeline">
    <div class="transport">
      <button id="playBtn" class="primary">▶ تشغيل</button>
      <button id="stopBtn">⏹ إيقاف</button>
      <input type="range" id="scrubber" min="0" max="5" step="0.02" value="0" style="flex:1;" />
      <span id="timeBadge" class="time-badge">0.00s / 5.00s</span>
    </div>
    <div class="kf-list" id="kfChips"></div>
  </section>

  <script>
    (function () {
      const DURATION = 5.0; // مدة المشهد بالثواني
      const state = {
        time: 0,
        playing: false,
        selectedId: null,
        layers: []
      };

      const canvas = document.getElementById("canvas");
      const layersList = document.getElementById("layersList");
      const scrubber = document.getElementById("scrubber");
      const timeBadge = document.getElementById("timeBadge");
      const playBtn = document.getElementById("playBtn");
      const kfChips = document.getElementById("kfChips");

      const controls = {
        textRow: document.getElementById("textRow"),
        text: document.getElementById("propText"),
        color: document.getElementById("propColor"),
        x: document.getElementById("propX"),
        y: document.getElementById("propY"),
        scale: document.getElementById("propScale"),
        rot: document.getElementById("propRot"),
        opacity: document.getElementById("propOpacity"),
        valX: document.getElementById("valX"),
        valY: document.getElementById("valY"),
        valScale: document.getElementById("valScale"),
        valRot: document.getElementById("valRot"),
        valOpacity: document.getElementById("valOpacity")
      };

      function createDefaultPose(type) {
        return {
          x: type === "text" ? 240 : 275,
          y: type === "text" ? 155 : 135,
          scale: 1,
          rot: 0,
          opacity: 1,
          color: type === "circle" ? "#22c55e" : type === "text" ? "#ffffff" : "#6c63ff",
          text: "نص متحرك"
        };
      }

      function addLayer(type) {
        const id = "layer_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
        const count = state.layers.length + 1;
        const nameMap = { rect: "مربع", circle: "دائرة", text: "نص" };
        const base = createDefaultPose(type);

        const layer = {
          id,
          name: `${nameMap[type] || "عنصر"} ${count}`,
          type,
          keyframes: [
            { t: 0, pose: { ...base } }
          ]
        };

        state.layers.push(layer);
        state.selectedId = id;
        renderAll();
      }

      function getSelectedLayer() {
        return state.layers.find((l) => l.id === state.selectedId) || null;
      }

      function lerp(a, b, f) {
        return a + (b - a) * f;
      }

      // حساب حالة العنصر عند أي لحظة زمنية عبر الاستيفاء الخطي بين الإطارات المفتاحية
      function evaluatePose(layer, t) {
        const kfs = [...layer.keyframes].sort((a, b) => a.t - b.t);
        if (kfs.length === 0) return createDefaultPose(layer.type);
        if (t <= kfs[0].t) return { ...kfs[0].pose };
        if (t >= kfs[kfs.length - 1].t) return { ...kfs[kfs.length - 1].pose };

        for (let i = 0; i < kfs.length - 1; i++) {
          const k1 = kfs[i];
          const k2 = kfs[i + 1];
          if (t >= k1.t && t <= k2.t) {
            const span = Math.max(0.0001, k2.t - k1.t);
            const f = (t - k1.t) / span;
            return {
              x: lerp(k1.pose.x, k2.pose.x, f),
              y: lerp(k1.pose.y, k2.pose.y, f),
              scale: lerp(k1.pose.scale, k2.pose.scale, f),
              rot: lerp(k1.pose.rot, k2.pose.rot, f),
              opacity: lerp(k1.pose.opacity, k2.pose.opacity, f),
              color: f < 0.5 ? k1.pose.color : k2.pose.color,
              text: f < 0.5 ? k1.pose.text : k2.pose.text
            };
          }
        }
        return { ...kfs[0].pose };
      }

      function getCurrentInspectorPose() {
        return {
          x: parseFloat(controls.x.value) || 0,
          y: parseFloat(controls.y.value) || 0,
          scale: parseFloat(controls.scale.value) || 1,
          rot: parseFloat(controls.rot.value) || 0,
          opacity: parseFloat(controls.opacity.value) || 1,
          color: controls.color.value,
          text: controls.text.value
        };
      }

      function syncInspectorFromTime() {
        const layer = getSelectedLayer();
        if (!layer) return;

        const pose = evaluatePose(layer, state.time);
        controls.textRow.style.display = layer.type === "text" ? "flex" : "none";
        controls.text.value = pose.text;
        controls.color.value = pose.color;
        controls.x.value = Math.round(pose.x);
        controls.y.value = Math.round(pose.y);
        controls.scale.value = pose.scale.toFixed(2);
        controls.rot.value = Math.round(pose.rot);
        controls.opacity.value = pose.opacity.toFixed(2);

        updateLabels(pose);
        renderKeyframeChips(layer);
      }

      function updateLabels(pose) {
        controls.valX.textContent = Math.round(pose.x);
        controls.valY.textContent = Math.round(pose.y);
        controls.valScale.textContent = Number(pose.scale).toFixed(2);
        controls.valRot.textContent = `${Math.round(pose.rot)}°`;
        controls.valOpacity.textContent = Number(pose.opacity).toFixed(2);
      }

      function renderKeyframeChips(layer) {
        kfChips.innerHTML = "";
        const sorted = [...layer.keyframes].sort((a, b) => a.t - b.t);
        sorted.forEach((kf) => {
          const chip = document.createElement("span");
          chip.className = "kf-chip";
          chip.textContent = `◆ ${kf.t.toFixed(2)}s`;
          chip.title = "اضغط للانتقال إلى هذا الإطار";
          chip.addEventListener("click", () => {
            state.playing = false;
            playBtn.textContent = "▶ تشغيل";
            state.time = kf.t;
            renderAll();
          });
          kfChips.appendChild(chip);
        });
      }

      function applyPoseToDomElement(el, layer, pose) {
        el.style.opacity = String(pose.opacity);
        el.style.transform = `translate(${pose.x}px, ${pose.y}px) rotate(${pose.rot}deg) scale(${pose.scale})`;

        if (layer.type === "rect") {
          el.style.width = "90px";
          el.style.height = "90px";
          el.style.background = pose.color;
          el.style.borderRadius = "12px";
          el.textContent = "";
        } else if (layer.type === "circle") {
          el.style.width = "90px";
          el.style.height = "90px";
          el.style.background = pose.color;
          el.style.borderRadius = "50%";
          el.textContent = "";
        } else if (layer.type === "text") {
          el.style.width = "auto";
          el.style.height = "auto";
          el.style.background = "transparent";
          el.style.color = pose.color;
          el.style.fontSize = "28px";
          el.style.fontWeight = "700";
          el.textContent = pose.text || "نص";
        }
      }

      function renderCanvas() {
        canvas.innerHTML = "";
        const previewPose = getSelectedLayer() ? getCurrentInspectorPose() : null;

        state.layers.forEach((layer) => {
          const el = document.createElement("div");
          el.className = "node" + (layer.id === state.selectedId ? " selected" : "");

          // أثناء التعديل المباشر بالمنزلقات نعرض القيمة الحالية للطبقة المحددة
          const isSelected = layer.id === state.selectedId;
          const pose = isSelected && previewPose ? previewPose : evaluatePose(layer, state.time);
          applyPoseToDomElement(el, layer, pose);

          el.addEventListener("mousedown", (e) => {
            e.stopPropagation();
            state.selectedId = layer.id;
            syncInspectorFromTime();
            renderLayersList();
            renderCanvas();

            const startX = e.clientX;
            const startY = e.clientY;
            const origX = parseFloat(controls.x.value) || 0;
            const origY = parseFloat(controls.y.value) || 0;

            function onMove(ev) {
              const nx = Math.max(0, Math.min(640, Math.round(origX + (ev.clientX - startX))));
              const ny = Math.max(0, Math.min(360, Math.round(origY + (ev.clientY - startY))));
              controls.x.value = nx;
              controls.y.value = ny;
              controls.valX.textContent = nx;
              controls.valY.textContent = ny;
              applyPoseToDomElement(el, layer, getCurrentInspectorPose());
            }

            function onUp() {
              window.removeEventListener("mousemove", onMove);
              window.removeEventListener("mouseup", onUp);
            }

            window.addEventListener("mousemove", onMove);
            window.addEventListener("mouseup", onUp);
          });

          canvas.appendChild(el);
        });
      }

      function renderLayersList() {
        layersList.innerHTML = "";
        if (state.layers.length === 0) {
          layersList.innerHTML = '<div style="color:var(--muted);font-size:12px;">لا توجد طبقات بعد</div>';
          return;
        }

        [...state.layers].reverse().forEach((layer) => {
          const item = document.createElement("div");
          item.className = "layer-item" + (layer.id === state.selectedId ? " active" : "");
          item.innerHTML = `<span>${layer.name}</span><span style="font-size:11px;color:var(--muted);">${layer.keyframes.length} ◆</span>`;
          item.addEventListener("click", () => {
            state.selectedId = layer.id;
            renderAll();
          });
          layersList.appendChild(item);
        });
      }

      function renderAll() {
        scrubber.value = state.time.toFixed(2);
        timeBadge.textContent = `${state.time.toFixed(2)}s / ${DURATION.toFixed(2)}s`;
        renderLayersList();
        syncInspectorFromTime();
        renderCanvas();
      }

      // أحداث الأزرار والخصائص
      document.getElementById("addRectBtn").addEventListener("click", () => addLayer("rect"));
      document.getElementById("addCircleBtn").addEventListener("click", () => addLayer("circle"));
      document.getElementById("addTextBtn").addEventListener("click", () => addLayer("text"));

      document.getElementById("deleteLayerBtn").addEventListener("click", () => {
        if (!state.selectedId) return;
        state.layers = state.layers.filter((l) => l.id !== state.selectedId);
        state.selectedId = state.layers.length ? state.layers[state.layers.length - 1].id : null;
        renderAll();
      });

      document.getElementById("addKeyframeBtn").addEventListener("click", () => {
        const layer = getSelectedLayer();
        if (!layer) return;
        const pose = getCurrentInspectorPose();
        const t = Number(state.time.toFixed(2));
        const existingIndex = layer.keyframes.findIndex((k) => Math.abs(k.t - t) < 0.03);
        if (existingIndex >= 0) {
          layer.keyframes[existingIndex].pose = pose;
        } else {
          layer.keyframes.push({ t, pose });
        }
        renderKeyframeChips(layer);
        renderLayersList();
      });

      document.getElementById("removeKeyframeBtn").addEventListener("click", () => {
        const layer = getSelectedLayer();
        if (!layer) return;
        layer.keyframes = layer.keyframes.filter((k) => Math.abs(k.t - state.time) >= 0.05);
        renderKeyframeChips(layer);
        renderLayersList();
      });

      [controls.x, controls.y, controls.scale, controls.rot, controls.opacity, controls.color, controls.text].forEach((input) => {
        input.addEventListener("input", () => {
          updateLabels(getCurrentInspectorPose());
          renderCanvas();
        });
      });

      scrubber.addEventListener("input", () => {
        state.playing = false;
        playBtn.textContent = "▶ تشغيل";
        state.time = parseFloat(scrubber.value) || 0;
        renderAll();
      });

      playBtn.addEventListener("click", () => {
        state.playing = !state.playing;
        playBtn.textContent = state.playing ? "⏸ إيقاف مؤقت" : "▶ تشغيل";
      });

      document.getElementById("stopBtn").addEventListener("click", () => {
        state.playing = false;
        playBtn.textContent = "▶ تشغيل";
        state.time = 0;
        renderAll();
      });

      // تصدير واستيراد JSON
      document.getElementById("exportBtn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify({ duration: DURATION, layers: state.layers }, null, 2)], {
          type: "application/json"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "light-motion-project.json";
        a.click();
        URL.revokeObjectURL(url);
      });

      const importFile = document.getElementById("importFile");
      document.getElementById("importBtn").addEventListener("click", () => importFile.click());
      importFile.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (Array.isArray(parsed.layers)) {
              state.layers = parsed.layers;
              state.selectedId = state.layers[0] ? state.layers[0].id : null;
              state.time = 0;
              renderAll();
            }
          } catch (_) {
            alert("ملف JSON غير صالح");
          }
        };
        reader.readAsText(file);
        importFile.value = "";
      });

      // حلقة التحريك السلسة
      let lastTs = null;
      function tick(ts) {
        if (lastTs !== null && state.playing) {
          const dt = (ts - lastTs) / 1000;
          state.time += dt;
          if (state.time > DURATION) {
            state.time = 0;
          }
          scrubber.value = state.time.toFixed(2);
          timeBadge.textContent = `${state.time.toFixed(2)}s / ${DURATION.toFixed(2)}s`;
          syncInspectorFromTime();
          renderCanvas();
        }
        lastTs = ts;
        requestAnimationFrame(tick);
      }

      // إضافة عنصر تجريبي أولي لبدء التجربة فوراً
      addLayer("rect");
      const first = getSelectedLayer();
      if (first) {
        first.keyframes = [
          { t: 0, pose: { x: 80, y: 135, scale: 1, rot: 0, opacity: 1, color: "#6c63ff", text: "" } },
          { t: 2.5, pose: { x: 470, y: 135, scale: 1.35, rot: 180, opacity: 1, color: "#ec4899", text: "" } },
          { t: 5, pose: { x: 80, y: 135, scale: 1, rot: 360, opacity: 1, color: "#6c63ff", text: "" } }
        ];
      }
      renderAll();
      requestAnimationFrame(tick);
    })();
  </script>
</body>
</html>