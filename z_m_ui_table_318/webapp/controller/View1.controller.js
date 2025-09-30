sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("nttdata.zmuitable318.controller.View1", {
        onInit() {
            const aData = [
                { OrderID: "1001", Customer: "ABC Corp", Amount: "5000" },
                { OrderID: "1002", Customer: "XYZ Ltd", Amount: "3000" },
                { OrderID: "1003", Customer: "Delta Inc", Amount: "7000" }
            ];

            const oModel = new JSONModel({ orders: aData });
            this.getView().setModel(oModel);

            // 🔹 View model controls edit modes independently for m.Table and ui.Table
            const oViewModel = new JSONModel({
                editModeM: false,
                editModeUI: false
            });
            this.getView().setModel(oViewModel, "viewModel");
        },

        // ---------- m.Table ----------
        onEditM() {
            this.getView().getModel("viewModel").setProperty("/editModeM", true); // 🔹
            this.byId("btnEditM").setVisible(false);                               // 🔹
            this.byId("btnSaveM").setVisible(true);                                // 🔹
        },

        onSaveM() {
            this.getView().getModel("viewModel").setProperty("/editModeM", false); // 🔹
            this.byId("btnEditM").setVisible(true);                                // 🔹
            this.byId("btnSaveM").setVisible(false);                               // 🔹
            MessageToast.show("m.Table changes saved");
        },

        onDeleteM() {
            const oTable = this.byId("idMTable");
            const oSelectedItem = oTable.getSelectedItem();
            if (!oSelectedItem) { MessageToast.show("Select a row in m.Table to delete"); return; }

            const sPath = oSelectedItem.getBindingContext().getPath(); // "/orders/idx"
            const oModel = this.getView().getModel();
            const aData = oModel.getProperty("/orders");
            const iIndex = parseInt(sPath.split("/")[2], 10);
            aData.splice(iIndex, 1);
            oModel.setProperty("/orders", aData);
            MessageToast.show("Row deleted from m.Table");
        },

        // ---------- ui.Table ----------
        onEditUI() {
            this.getView().getModel("viewModel").setProperty("/editModeUI", true); // 🔹
            this.byId("btnEditUI").setVisible(false);                               // 🔹
            this.byId("btnSaveUI").setVisible(true);                                // 🔹
        },

        onSaveUI() {
            this.getView().getModel("viewModel").setProperty("/editModeUI", false); // 🔹
            this.byId("btnEditUI").setVisible(true);                                // 🔹
            this.byId("btnSaveUI").setVisible(false);                               // 🔹
            MessageToast.show("ui.Table changes saved");
        },

        onDeleteUI() {
            const oUITable = this.byId("idUITable");
            const iIndex = oUITable.getSelectedIndex(); // 🔹 ui.Table selection API
            if (iIndex === -1) { MessageToast.show("Select a row in ui.Table to delete"); return; }

            const oModel = this.getView().getModel();
            const aData = oModel.getProperty("/orders");
            aData.splice(iIndex, 1);
            oModel.setProperty("/orders", aData);
            MessageToast.show("Row deleted from ui.Table");
        }
    });
});
