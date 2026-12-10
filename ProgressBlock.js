// Progress Block API
class ProgressBlock {
    constructor(size, fillColor, emptyColor, backgroundColor, borderWidth, visibility){
        this.size = size;
        this.fillColor = fillColor;
        this.backgroundColor = backgroundColor;
        this.emptyColor = emptyColor;
        this.borderWidth = borderWidth;
        this.visibility = visibility;

        this.animation = null;

        this.class = "progress-block"

        this.HTML = this.initElement();
        this.setValue(75) // default
        this.setHidden(!this.visibility);
        
    }  
    initElement() {
        const element = document.createElement("div");
        element.className = this.class;

        element.style.width = `${this.size}px`;
        element.style.height = `${this.size}px`;
        element.style.borderRadius = "50%";

        const innerRadius = `calc(100% - ${this.borderWidth}px)`;

        element.style.background = `
            radial-gradient(closest-side, ${this.backgroundColor} ${innerRadius}, transparent ${innerRadius}),
            conic-gradient(
                ${this.fillColor} 0% var(--progress-value),
                ${this.emptyColor} var(--progress-value) 100%
            )
        `;

        return element;
    }   

    setValue(value) {
        if (value >= 0 && value <= 100) this.HTML.style.setProperty("--progress-value", `${value}%`);
    }

    setAnimated(enabled){
        if(enabled && this.animation === null){
            this.animation = this.HTML.animate(
                [
                    { transform: "rotate(0deg)" },
                    { transform: "rotate(360deg)" }
                ],
                {
                    duration: 2000,
                    iterations: Infinity,
                    easing: "linear"
                }
            );
        }
        if (!enabled && this.animation !== null) {
            this.animation.cancel();
            this.animation = null;
        }
    }

    setHidden(enabled) {
        this.visibility = !enabled;
        this.HTML.style.visibility = enabled ? "hidden" : "visible";
    }
}
