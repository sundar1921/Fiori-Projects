sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
], function (Controller, JSONModel, MessageBox, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("ztask1.controller.View1", {
          

        onInit: function () {
            // var oModel = new JSONModel({
            //     teams: []
            // });
            // this.getView().setModel(oModel, "oModel");

            var oModel = this.getOwnerComponent().getModel("oModel");
            this.getView().setModel(oModel, "oModel");

        },

        onSubmit: function () {
            var oView = this.getView();
            var oModel = oView.getModel("oModel");
            var data = oModel.getData();

            var id = oView.byId("i1").getValue();
            var name = oView.byId("i2").getValue();
            var location = oView.byId("i3").getValue();
            var Score= oView.byId("i4").getValue();


            // Collect selected sports
            var sports = [];
            if (oView.byId("c1").getSelected()) sports.push("Box cricket");
            if (oView.byId("c2").getSelected()) sports.push("Volley Ball");
            if (oView.byId("c3").getSelected()) sports.push("Badminton");
            if (oView.byId("c4").getSelected()) sports.push("Carrom");

            // Determine selected team
            var selectedTeam = "";
            if (oView.byId("rb1").getSelected()) selectedTeam = "Professional Panthers";
            else if (oView.byId("rb2").getSelected()) selectedTeam = "Stratergy Strikers";
            else if (oView.byId("rb3").getSelected()) selectedTeam = "Industry Vikings";

            // Validation
            if (!id || !name || !location|| !Score || sports.length === 0 || !selectedTeam) {
                MessageBox.warning("Please fill all required details.");
                return;
            }
            if(isNaN(Score) || Score<1 || Score>100){
                MessageBox.error("Score must be a number between 1 and 100");
                return;
            }

            var newEntry = {
                ID: id,
                Name: name,
                Location: location,
                Score: parseInt(Score),
                Sports: sports.join(", "),
                Team: selectedTeam
            };

            // Prevent duplicate IDs (only for new record)
             var duplicate = data.teams.find(item => item.ID === id && (!this._editingContext || item.ID !== this._editingContext.getObject().ID));
            if (duplicate) {
                MessageBox.error("A record with this ID already exists. Please use a unique ID.");
                return;
            }

            // If editing an existing record
            if (this._editingContext) {
                var oldRecord = this._editingContext.getObject();
                var index = data.teams.findIndex(item => item.ID === oldRecord.ID);
                if (index !== -1) {
                    data.teams[index] = newEntry;
                }
                this._editingContext = null;
                MessageToast.show("Record updated successfully!");
            } else {
                data.teams.push(newEntry);
                MessageToast.show("New record added successfully!");

           }
            oModel.setData(data);
            oModel.refresh(true);
            this.onReset();
            this.onShowAllTeams();

            try {
            localStorage.setItem("teamsData", JSON.stringify(data.teams));
            console.log("🟩 Teams data saved to localStorage:", data.teams);
            } catch (e) {
            console.error("Error saving to localStorage:", e);
            }
        },


        
        onDelete: function (oEvent) {
            var oModel = this.getView().getModel("oModel");
            var data = oModel.getData();

            var oItem = oEvent.getSource().getParent().getParent();
            var oContext = oItem.getBindingContext("oModel");
            var record = oContext.getObject();

            MessageBox.confirm("Are you sure you want to delete this record?", {
                actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.YES) {
                        data.teams = data.teams.filter(item => item.ID !== record.ID);
                        oModel.refresh(true);
                        MessageToast.show("Record deleted successfully!");
                    }
                }
            });
        },

        onEdit: function (oEvent) {
            var oView = this.getView();
            var oItem = oEvent.getSource().getParent().getParent();
            var oContext = oItem.getBindingContext("oModel");
            var record = oContext.getObject();

            // Prefill inputs
            oView.byId("i1").setValue(record.ID);
            oView.byId("i2").setValue(record.Name);
            oView.byId("i3").setValue(record.Location);
            oView.byId("i4").setValue(record.Score);

            // Prefill checkboxes
            var sports = record.Sports.split(", ");
            ["c1", "c2", "c3", "c4"].forEach(id => {
                var checkbox = oView.byId(id);
                checkbox.setSelected(sports.includes(checkbox.getText()));
            });

            // Prefill team radio buttons
            oView.byId("rb1").setSelected(record.Team === "Professional Panthers");
            oView.byId("rb2").setSelected(record.Team === "Stratergy Strikers");
            oView.byId("rb3").setSelected(record.Team === "Industry Vikings");

            this._editingContext = oContext;
            MessageBox.information("Edit mode activated. Modify details and press Submit to update.");
        },

        
        onShowTeamA: function () {
           // this._highlightButton("b2")
            this._filterTable("Professional Panthers");
        },
        onShowTeamB: function () {
           // this._highlightButton("b3")
            this._filterTable("Stratergy Strikers");
        },
        onShowTeamC: function () {
           // this._highlightButton("b4")
            this._filterTable("Industry Vikings");
        },
        onShowAllTeams : function() {
           // this._highlightButton("b1")
            var oTable = this.getView().byId("table1");
            var oBinding = oTable.getBinding("items");
            oBinding.filter([]);
        },

        _filterTable: function (teamName) {
            var oTable = this.getView().byId("table1");
            var oBinding = oTable.getBinding("items");
            var oFilter = new Filter("Team", FilterOperator.EQ, teamName);
            oBinding.filter([oFilter]);
        },


        onReset: function () {
            var oView = this.getView();
            ["i1", "i2", "i3" ,"i4"].forEach(id => oView.byId(id).setValue(""));
            ["c1", "c2", "c3", "c4"].forEach(id => oView.byId(id).setSelected(false));
            ["rb1", "rb2", "rb3"].forEach(id => oView.byId(id).setSelected(false));
        },

        onScoreColor: function() {
                // Apply color to Score column after table update
             var oTable = this.byId("table1");
            var aItems = oTable.getItems();

             aItems.forEach(function(item) {
                 var oScoreText = item.getCells()[3]; 
                 var score = parseInt(oScoreText.getText());

                 oScoreText.removeStyleClass("redText");
                 oScoreText.removeStyleClass("greenText");

                 // Apply new class based on score
                 if (score < 35) {
                  oScoreText.addStyleClass("redText");
                 } else {
                  oScoreText.addStyleClass("greenText");
                 }
             });
        },
        onNextView: function (oEvent) {
          var oModel = this.getOwnerComponent().getModel("oModel");
          var oItem = oEvent.getSource().getParent().getParent(); 
          var oContext = oItem.getBindingContext("oModel");
          var selectedRow = oContext.getObject();

          
          var oModel = this.getOwnerComponent().getModel("oModel");

           
          oModel.setProperty("/selectedRow", selectedRow);

            var oNextpage = sap.ui.core.UIComponent.getRouterFor(this);
            oNextpage.navTo("View2");
        },

         onSysDetails: function () {
            var oDeviceInfo = {
            OS: sap.ui.Device.os.name,
            OSVersion: sap.ui.Device.os.versionStr,
            Browser: sap.ui.Device.browser.name + " " + sap.ui.Device.browser.versionStr,
            Language: sap.ui.getCore().getConfiguration().getLanguage(),
            Screen_Width: sap.ui.Device.resize.width,
            Screen_Height: sap.ui.Device.resize.height,
            DeviceType: sap.ui.Device.system.phone ? "Phone" :
                    sap.ui.Device.system.tablet ? "Tablet" : "Desktop / Laptop"
        };

            var sDetails =
            "Operating System: " + oDeviceInfo.OS + "\n" +
            "OS Version: " + oDeviceInfo.OSVersion + "\n" +
            "Browser: " + oDeviceInfo.Browser + "\n" +
            "Language: " + oDeviceInfo.Language + "\n" +
            "Screen Width: " + oDeviceInfo.Screen_Width + "\n" +
            "Screen Height: " + oDeviceInfo.Screen_Height + "\n" +
            "Device Type: " + oDeviceInfo.DeviceType;

            MessageBox.information(sDetails, {
            title: "System Details"
            });
        },
        // _highlightButton: function (sButtonId) {
        //     const aButtonIds = ["b1", "b2", "b3", "b4"]; // IDs of your team buttons

        //     aButtonIds.forEach(id => {
        //     const oBtn = this.byId(id);
        //     if (oBtn) {
        //         oBtn.removeStyleClass("activeButton");
        //     }
        //  });

        //     const oClickedBtn = this.byId(sButtonId);
        //     if (oClickedBtn) {
        //         oClickedBtn.addStyleClass("activeButton");
        //     }
        // }
    });
});
