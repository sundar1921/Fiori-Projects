sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        onNavPress: function() {
           var oCrossApllication = sap.ushell.Container.getService("CrossApplicationNavigation");
           oCrossApllication.toExternal({
            target: {
                semanticObject: "z_flidet_318",
                action: "display"
            }
           });
        }
    };
});