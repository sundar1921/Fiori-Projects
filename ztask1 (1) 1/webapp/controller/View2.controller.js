sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("ztask1.controller.View2", {
        onInit: function () {
            var oMainModel = this.getOwnerComponent().getModel("oModel");
           // this.getView().setModel(oMainModel, "oModel");


           var savedData = localStorage.getItem("teamsData");
            if (savedData) {
            try {
            var parsed = JSON.parse(savedData);
            oMainModel.setProperty("/teams", parsed);
            console.log("Chart loaded teams from localStorage:", parsed);
            } catch (e) {
            console.error("Error parsing localStorage data:", e);
            }
            }
            
            this.getView().addEventDelegate({
              onAfterShow:this._loadChartData.bind(this)  
         });
        },
        _loadChartData:function(){
            var oMainModel=this.getView().getModel("oModel");
            var allRows = oMainModel.getProperty("/teams") || [];

            if(!allRows.length){
                console.warn("No Data found in /teams for chart");
                return;
            }
            
            var oVizFrame = this.byId("idVizFrame");
            if(oVizFrame){
                oVizFrame.setVizProperties({
                    title:{text: "All Players Score OverView by column chart"},
                    legend : {visible:false},
                    plotArea: {
                        dataLabel: {visible:true},
                    },
                    categoryAxis: {
                        title:{visible:true, text:"Name"}
                    },
                    valueAxis: {
                        title: { visible:true, text:"Score"}
                    }
                });
            }
            var oVizFrame = this.byId("idVizFrame1");
            if(oVizFrame){
                oVizFrame.setVizProperties({
                    title:{text: "All Players Score OverView by pie chart"},
                    legend : {visible:false},
                    plotArea: {
                        dataLabel: {visible:true}
                    },
                    categoryAxis: {
                        title:{visible:true, text:"Name"}
                    },
                    valueAxis: {
                        title: { visible:true, text:"Score"}
                    }
                });
            }
        },
        onPreviousView: function () {
            var oNextpage = sap.ui.core.UIComponent.getRouterFor(this);
            oNextpage.navTo("View1");
        },
    });
});