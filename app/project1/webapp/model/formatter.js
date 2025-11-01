sap.ui.define([],()=>{
    "use strict";

    return {
        statusState: function(sStatus){
            switch(sStatus){
                case "Free":
                    return "Success";
                case "Occupied":
                    return "Error";
                case "Maintenance":
                    return "Warning";
                default:
                    return "Error";
            }
        }
    }
})