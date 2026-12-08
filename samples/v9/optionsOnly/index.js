import data from "./items.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec/json/v8/spec.json" with { type: "json" };
import instructions from "https://keshavsoft.github.io/declarative-instructions-single/json/v6/instructions.json" with { type: "json" };

const targetHtmlId = "selectId";

const start = () => {
    try {
        console.log("spec : ", spec);

        const localBase = structuredClone(spec?.headerBase);

        const result = window.ks.jsonRenderers.fromInstructions.render({
            type: "select.optionsOnly",
            columns: [],
            data,
            targetHtmlId,
            appendPosition: "replace",
            showLog: true,
            classToApply: ""
        });
        console.log("result : ", result);
    } catch (err) {
        console.error("V7 Table error:", err);
        const container = document.getElementById(targetHtmlId);
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

start();