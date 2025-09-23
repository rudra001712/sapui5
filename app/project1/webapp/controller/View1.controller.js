sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], (Controller, JSONModel, Filter, FilterOperator, MessageToast) => {
    "use strict";

    return Controller.extend("com.aging.project1.controller.View1", {
        onInit() {
            const oModel = this.getOwnerComponent().getModel();

            // --- If using OData V2 model ---
            /*
            oModel.read("/Stocks", {
                success: (oData) => {
                    const aAgingData = this._processAgingData(oData.results);
                    const oJsonModel = new JSONModel(aAgingData);
                    this.getView().byId("idTble").setModel(oJsonModel);
                },
                error: (oError) => {
                    console.error("Error while reading Stocks:", oError);
                }
            });
            */

            // --- If using OData V4 model ---
            oModel.bindList("/Stocks").requestContexts().then((aContexts) => {
                const aStocks = aContexts.map(oCtx => oCtx.getObject());
                const aProcessed = this._processAgingData(aStocks);

                const oJsonModel = new JSONModel({data:aProcessed});
                this.getView().byId("idTble").setModel(oJsonModel);
            }).catch((oError) => {
                console.error("Error while fetching Stocks:", oError);
            });
        },

        _processAgingData(aStocks) {
            const today = new Date();
            const oGroupedStocks = {};  // Group by Plant + Material

            aStocks.forEach(stock => {
                // Unique key ensures one row per Plant+Material
                const sKey = stock.Plant + "_" + stock.material_MaterialID;

                // Initialize row if first time
                if (!oGroupedStocks[sKey]) {
                    oGroupedStocks[sKey] = {
                        Plant: stock.Plant,
                        Material: stock.material_MaterialID,
                        TotalStocks: 0,
                        Bucket0_30: 0,
                        Bucket31_60: 0,
                        Bucket61_90: 0,
                        Bucket90Plus: 0
                    };
                }

                // Calculate age of stock in days
                const iDaysOld = Math.floor(
                    (today - new Date(stock.GRDate)) / (1000 * 60 * 60 * 24)
                );

                // Update totals
                oGroupedStocks[sKey].TotalStocks += stock.Quantity;

                // Distribute into buckets
                if (iDaysOld <= 30) {
                    oGroupedStocks[sKey].Bucket0_30 += stock.Quantity;
                } else if (iDaysOld <= 60) {
                    oGroupedStocks[sKey].Bucket31_60 += stock.Quantity;
                } else if (iDaysOld <= 90) {
                    oGroupedStocks[sKey].Bucket61_90 += stock.Quantity;
                } else {
                    oGroupedStocks[sKey].Bucket90Plus += stock.Quantity;
                }
            });

            // Return array for binding
            return Object.values(oGroupedStocks);
        },
        onSearch(oEvent){
            const sQuery = oEvent.getParameter('newValue') || '' ;
            const oBinding = this.byId('idTble').getBinding("items");

            if(sQuery){

                //here fuzzy search will work with all three properties
                const oFilterPlant = new Filter('Plant',FilterOperator.Contains, sQuery);
                const oFilterMaterial = new Filter('Material',FilterOperator.Contains, sQuery);
                const oFilterTotalStock = new Filter('TotalStocks',FilterOperator.EQ, sQuery);

                const oCombined = new Filter({
                    filters:[oFilterMaterial,oFilterPlant,oFilterTotalStock],
                    and:false
                });
                oBinding.filter([oCombined])
            }else{
                // Reset: show all items again
                oBinding.filter([])
            }

        },
        onDownloadExcel(){
            //get the table
            const oTable = this.byId('idTble');
            const oModel  = oTable.getModel();

            if(!oModel){
                MessageToast.show("No Data Availablw to download..");
                return;
            }

            //get The data from jsonModel
            const aData = oModel.getProperty('/data');

            //convert Json to worksheet
            const ws = XLSX.utils.json_to_sheet(aData);

            //create a new workbook
            const wb = XLSX.utils.book_new();

            //append worksheet to workbook
            XLSX.utils.book_append_sheet(wb, ws, "StockAging");

            //Download Excel file
            XLSX.writeFile(wb, "StockAging.xlsx");

            /* 
             XLSX.utils.book_append_sheet(wb, ws, "StockAging");
            📌 Parameters explained
            1.wb(WorkBook)
                this is our excel file container.
                we create it with XLSX.utils.book_new();
                It is the Empty excel File whithout any sheet.

            2.ws (WorkSheet)
                this is single sheet(one tab in excel);
                we created it using XLSX.utils.json_to_sheet(aData);
                It contains Rows and columns of our data in Excel's Internal Format.

            3.StockAging:-
                This is simply the Tab name or sheet name , we will see excel.
                Example:if You open the excel, you will see at the bottom tab name labelled
                we can call it "Sheet1", "Report", or anything else.
            */
        }
    });
});
