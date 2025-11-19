sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "ztask1/model/models"
], (UIComponent,JSONModel, models) => {
    "use strict";

    return UIComponent.extend("ztask1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            //set the device model
            this.setModel(models.createDeviceModel(), "device");
            var oModel= new JSONModel({
                teams: [],
                selectedRow:{}
            })

            var savedData = localStorage.getItem("teamsData");
            if (savedData) {
                try {
                    var parsed = JSON.parse(savedData);
                    oModel.setProperty("/teams", parsed);
                    console.log("Loaded teams from localStorage:", parsed);
                } catch (e) {
                    console.error("Error parsing localStorage data:", e);
                }
            }
            this.setModel(oModel, "oModel");

            // enable routing
            this.getRouter().initialize();
        }
        
    });
});