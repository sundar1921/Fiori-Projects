sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        onCreate: function(oEvent) {
            MessageToast.show("Custom handler invoked.");
        }
    }
});
