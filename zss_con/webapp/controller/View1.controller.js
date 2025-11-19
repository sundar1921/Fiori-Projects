sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/Button",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/VBox"

], (Controller, JSONModel, MessageToast, Button, Dialog, Label, Input, VBox) => {
    "use strict";

    return Controller.extend("zsscon.controller.View1", {
        onInit() {
            var oModel = new JSONModel();
            var sPath = sap.ui.require.toUrl("zsscon/model/Employees.json")
            oModel.loadData(sPath);
            this.getView().setModel(oModel);
        },

        // Create
        onAdd: function () {
            var that = this;

            var oDialog = new Dialog({
                title: "Add Employee",
                content: new VBox({
                    items: [
                        new Label({ text: "ID :" }),
                        new Input("InpId"),
                        new Label({ text: "Name :" }),
                        new Input("InpName"),
                        new Label({ text: "Role :" }),
                        new Input("InpRole"),
                        new Label({ text: "Salary :" }),
                        new Input("InpSalary"),
                        new Label({ text: "Location :" }),
                        new Input("InpLocation"),
                    ]
                }),
                beginButton: new Button({
                    text: "save",
                    press: function () {
                        var oModel = that.getView().getModel();
                        var aData = oModel.getProperty("/Employees");

                        var oNew = {
                            Id: sap.ui.getCore().byId("InpId").getValue(),
                            Name: sap.ui.getCore().byId("InpName").getValue(),
                            Role: sap.ui.getCore().byId("InpRole").getValue(),
                            Salary: sap.ui.getCore().byId("InpSalary").getValue(),
                            Location: sap.ui.getCore().byId("InpLocation").getValue()
                        };

                        aData.push(oNew);
                        oModel.setProperty("/Employees", aData);
                        MessageToast.show("Employee Added Succesfully!");
                        oDialog.close();
                    }
                }),
                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });
            oDialog.open();
        },

        // Update

        onEdit: function () {
            var oTable = this.byId("employeeTable");
            var oSelected = oTable.getSelectedItem();

            if (!oSelected) {
                sap.m.MessageToast.show("Please select an employee to edit.");
                return;
            }

            var sPath = oSelected.getBindingContext().getPath(); // e.g., "/Employees/2"
            var oModel = this.getView().getModel();
            var oData = oModel.getProperty(sPath);
            var that = this;

            var oDialog = new sap.m.Dialog({
                title: "Edit Employee",
                content: new sap.m.VBox({
                    items: [
                        new sap.m.Label({ text: "ID :" }),
                        new sap.m.Input("editId", { value: oData.Id, editable: false }),
                        new sap.m.Label({ text: "Name :" }),
                        new sap.m.Input("editName", { value: oData.Name }),
                        new sap.m.Label({ text: "Role :" }),
                        new sap.m.Input("editRole", { value: oData.Role }),
                        new sap.m.Label({ text: "Salary :" }),
                        new sap.m.Input("editSalary", { value: oData.Salary }),
                        new sap.m.Label({ text: "Location :" }),
                        new sap.m.Input("editLocation", { value: oData.Location })
                    ]
                }),
                beginButton: new sap.m.Button({
                    text: "Save",
                    press: function () {
                        // Get updated values
                        var sName = sap.ui.getCore().byId("editName").getValue();
                        var sRole = sap.ui.getCore().byId("editRole").getValue();
                        var sSalary = sap.ui.getCore().byId("editSalary").getValue();
                        var sLocation = sap.ui.getCore().byId("editLocation").getValue();

                        // Update JSON object
                        oData.Name = sName;
                        oData.Role = sRole;
                        oData.Salary = sSalary;
                        oData.Location = sLocation;

                        // Get full Employees array and reassign to trigger re-render
                        var aEmployees = oModel.getProperty("/Employees");
                        var iIndex = parseInt(sPath.split("/")[2], 10);
                        aEmployees[iIndex] = oData;
                        oModel.setProperty("/Employees", aEmployees);

                        sap.m.MessageToast.show("Employee updated successfully!");
                        oDialog.close();
                    }
                }),
                endButton: new sap.m.Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },

        // Delete

        onDelete: function () {
            var oTable = this.byId("employeeTable");
            var oSelected = oTable.getSelectedItem();

            if (!oSelected) {
                MessageToast.show("Please select an employee to delete.");
                return;
            }

            var sPath = oSelected.getBindingContext().getPath();
            var oModel = this.getView().getModel();
            var aData = oModel.getProperty("/Employees");

            var iIndex = parseInt(sPath.split("/")[2], 10);
            aData.splice(iIndex, 1);

            oModel.setProperty("/Employees", aData);
            oTable.removeSelections(true);

            MessageToast.show("Employee deleted successfully!");
        }
    });
});