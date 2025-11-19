sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("nttdata.zssbasic.controller.View1", {
        onInit() {
            var oModel = new sap.ui.model.json.JSONModel({
                items: [
                    {name: "Item 1"},
                    {name: "Item 2"},
                    {name: "Item 3"}
                ]
            });
            this.getView().setModel(oModel);
        },
            onButtonPress: function () {
                MessageToast.show("Button clicked");
            },

            onInputChange: function (oEvent) {
                var inputChange = oEvent.getParameter("value");
                MessageToast.show("You Have Entered " + inputChange);
            },

            onSwitchChange: function (oEvent) {
                var state = oEvent.getParameter("state");
                MessageToast.show("Switch is " + (state ? "ON" : "OFF"))
            },

            onComboBoxChange: function (oEvent) {
                var selectedItem = oEvent.getParameter("selectedItem").getText();
                MessageToast.show("Selected Item is : " + selectedItem);
            },

            
            onItemPress: function (oEvent) {
            var selectedItem = oEvent.getSource().getTitle();
            MessageToast.show("Selected: " + selectedItem);
        }

           
    });
});