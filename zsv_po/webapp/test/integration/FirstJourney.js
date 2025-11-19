sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZI_PO_OVERDUE_ITEMList.iSeeThisPage();

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZI_PO_OVERDUE_ITEMList.onFilterBar().iExecuteSearch();
            
            Then.onTheZI_PO_OVERDUE_ITEMList.onTable().iCheckRows();

            When.onTheZI_PO_OVERDUE_ITEMList.onTable().iPressRow(0);
            Then.onTheZI_PO_OVERDUE_ITEMObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});