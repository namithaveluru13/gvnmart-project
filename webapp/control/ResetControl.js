sap.ui.define([
    "sap/ui/core/Control",
    "sap/m/Button"
], function (Control, Button) {
    "use strict";

    return Control.extend("gvnmart.control.ResetControl", {

        metadata: {
            events: {
                reset: {}
            },
            aggregations: {
                _btn: { type: "sap.m.Button", multiple: false, visibility: "hidden" }
            }
        },

        init: function () {
            var that = this;

            var oBtn = new Button({
                text: "Reset",
                type: "Reject",
                press: function () {
                    that.fireReset();
                }
            });

            this.setAggregation("_btn", oBtn);
        },

        renderer: function (oRM, oControl) {
            oRM.openStart("div", oControl);
            oRM.openEnd();

            oRM.renderControl(oControl.getAggregation("_btn"));

            oRM.close("div");
        }

    });
});