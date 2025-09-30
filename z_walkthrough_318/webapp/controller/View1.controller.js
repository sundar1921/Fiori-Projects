sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], (Controller, MessageToast, JSONModel, ResourceModel) => {
    "use strict";

    return Controller.extend("nttdata.zwalkthrough318.controller.View1", {
        onInit() {
            var oData = {
                recipient: {
                    name: "World"
                }
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);

            var i18nModel = new ResourceModel({
                bundleName: "nttdata.zwalkthrough318.i18n.i18n"
            });
            this.getView().setModel(i18nModel, "i18n");

        
        },

        
        onShowHello() {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            var sRecipient = this.getView().getModel().getProperty("/recipient/name");
            var sMsg = oBundle.getText("helloMsg", [sRecipient]);
            MessageToast.show(sMsg);
        },

        async onOpenDialog() {
                this.oDialog ??= await this.loadFragment({
                    name: "nttdata.zwalkthrough318.view.HelloDialog"
                });
                this.oDialog.open();
        },

        onCloseDialog() {
			this.byId("helloDialog").close();
		}
    });
});
