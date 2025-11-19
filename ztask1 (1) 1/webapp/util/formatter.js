sap.ui.define([], function () {
    "use strict";
    return {
        scoreColor: function(Score) {
            Score = parseInt(Score);
            return Score < 35 ? "redText" : "greenText";
        }
    };
});