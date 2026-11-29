(function() {
  var addonName = "videoEffectsAddon";

  try {
    // Ensure global undo stack
    window[addonName + "UndoStack"] = window[addonName + "UndoStack"] || [];
    var undoStack = window[addonName + "UndoStack"];
    var oldColorsState = colorsCheckbox ? colorsCheckbox.checked : false;

    function initVideo() {
      var video = document.getElementById("mediaPlayer") || document.querySelector("video");
      if (!video) {
        setTimeout(initVideo, 200);
        return;
      }
      setupUI(video);
    }

    function setupUI(video) {
      // save OG style
      var originalStyle = video.getAttribute("style") || "";
      undoStack.push(function() {
        video.setAttribute("style", originalStyle);
      });
      
// Hide Vivid Colors checkbox and label, and remove <br> above it
// its hidden because it alters color options
// this script can also do
var colorsCheckbox = document.getElementById("colorsCheckbox");
var colorsCheckboxLabel = null;

if (colorsCheckbox) {

  // find label containing "Vivid Colors" opt
  var labels = document.querySelectorAll("label");
  for (var i = 0; i < labels.length; i++) {
    if (labels[i].textContent.includes("Vivid Colors")) {
      colorsCheckboxLabel = labels[i];
      break;
    }
  }

    // find <br>
  var prev = colorsCheckboxLabel.previousElementSibling;
  if (prev && prev.tagName.toLowerCase() === "br") {
    brAboveCheckbox = prev;
    brAboveCheckbox.style.display = "none"; // hide it
    undoStack.push(function() {
      brAboveCheckbox.style.display = ""; // restore
    });
  }

  colorsCheckbox.style.display = "none";
  if (colorsCheckboxLabel) colorsCheckboxLabel.style.display = "none";
  var oldColorsState = colorsCheckbox.checked;
  colorsCheckbox.checked = false;

  undoStack.push(function() {
    colorsCheckbox.style.display = "";
    if (colorsCheckboxLabel) colorsCheckboxLabel.style.display = "";
    colorsCheckbox.checked = oldColorsState;
  });
}


      // make container for sliders
      var container = document.createElement("div");
      Object.assign(container.style, {
        position: "fixed",
        top: "10px",
        right: "10px",
        background: "rgba(0,0,0,0.8)",
        color: "white",
        padding: "10px",
        borderRadius: "5px",
        zIndex: 9999,
        fontFamily: "sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "auto"
      });
      document.body.appendChild(container);
      undoStack.push(function() {
        if (container.parentNode) container.parentNode.removeChild(container);
      });

      function createSlider(name, min, max, step, value) {
        var label = document.createElement("label");
        Object.assign(label.style, { marginBottom: "5px", display: "flex", flexDirection: "column", alignItems: "center", fontSize: "12px" });

        var span = document.createElement("span");
        span.innerText = name;
        span.style.marginBottom = "2px";
        label.appendChild(span);

        var slider = document.createElement("input");
        slider.type = "range";
        slider.min = min;
        slider.max = max;
        slider.step = step;
        slider.value = value;
        slider.style.width = "150px";
        label.appendChild(slider);

        container.appendChild(label);
        return slider;
      }

      // effect sliders
      var effects = { scale: 1, brightness: 1, contrast: 1, saturate: 1 };
      var zoomSlider = createSlider("Zoom", 1, 3, 0.01, 1);
      var brightnessSlider = createSlider("Brightness", 0.5, 2, 0.01, 1);
      var contrastSlider = createSlider("Contrast", 0.5, 2, 0.01, 1);
      var saturationSlider = createSlider("Saturation", 0.5, 2, 0.01, 1);

      function applyEffects() {
        video.style.transform = "scale(" + effects.scale + ")";
        video.style.transformOrigin = "center center";
        video.style.filter = "brightness(" + effects.brightness + ") contrast(" + effects.contrast + ") saturate(" + effects.saturate + ")";
      }

      zoomSlider.addEventListener("input", function() { effects.scale = zoomSlider.value; applyEffects(); });
      brightnessSlider.addEventListener("input", function() { effects.brightness = brightnessSlider.value; applyEffects(); });
      contrastSlider.addEventListener("input", function() { effects.contrast = contrastSlider.value; applyEffects(); });
      saturationSlider.addEventListener("input", function() { effects.saturate = saturationSlider.value; applyEffects(); });

      var resetBtn = document.createElement("button");
      resetBtn.innerText = "Reset";
      Object.assign(resetBtn.style, { marginTop: "5px", padding: "5px 8px", fontSize: "12px", cursor: "pointer", borderRadius: "3px", border: "none", background: "#555", color: "white" });
      resetBtn.addEventListener("click", function() {
        effects = { scale: 1, brightness: 1, contrast: 1, saturate: 1 };
        zoomSlider.value = effects.scale;
        brightnessSlider.value = effects.brightness;
        contrastSlider.value = effects.contrast;
        saturationSlider.value = effects.saturate;
        applyEffects();
      });
      container.appendChild(resetBtn);

      // Apply initial effects
      applyEffects();
    }

    initVideo();

    // Undo on script removal
    var script = document.currentScript;
    if (script && script.parentNode) {
      var observer = new MutationObserver(function(mutations) {
        for (var m = 0; m < mutations.length; m++) {
          for (var n = 0; n < mutations[m].removedNodes.length; n++) {
            if (mutations[m].removedNodes[n] === script) {
              for (var i = undoStack.length - 1; i >= 0; i--) {
                try { undoStack[i](); } catch (e) { console.error(e); }
              }
              observer.disconnect();
            }
          }
        }
      });
      observer.observe(script.parentNode, { childList: true });
    }

  } catch (err) {
    console.error("[" + addonName + "] Error during initialization:", err);
    throw err;
  }
})();
