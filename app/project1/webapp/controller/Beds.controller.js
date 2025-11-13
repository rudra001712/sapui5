sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/te/project1/model/formatter",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
],(Controller, formatter, JSONModel,MessageToast)=>{
    "use strict";

    return Controller.extend("com.te.project1.controller.Beds",{
        formatter: formatter  ,
        onInit(){
            //create a model for bed status
            const oBedStausModel = new JSONModel({
                BedStatus:[
                    { key: "Free", text: "Free" },
                    { key: "Occupied", text: "Occupied" },
                    { key: "Maintenance", text: "Maintenance" }
                ]
            })
            this.getView().setModel(oBedStausModel,'bedVh')

        },
        onOpenAddDialog(){   // open dialog
            this.byId('idDialogAddBed').open();
            //create unique id for Bed
            const bedId = "B"+ Date.now().toString().slice(-5);
            this.byId('bedId').setValue(bedId);
        },

        // Called after Save or Cancel, to reset fields
        onAfterCloseDialog(){   // open dialog
            this.byId('inpBedNum').setValue('');
            this.byId('inpWard').setValue('');
            this.byId('inpStatus').setValue('');
        },

        //called when we press cancel button on dialog
        onCancel(){
            this.byId('idDialogAddBed').close();
        },
        //save bed
        onSaveBed(){
            const oModel = this.getView().getModel();

            const sBedId  = this.byId('bedId').getValue();
            const sBedNumber  = this.byId('inpBedNum').getValue();
            const sWard  = this.byId('inpWard').getValue();
            const sStatus  = this.byId('statusSelect').getSelectedKey();

            if(!sBedNumber || !sWard || !sStatus){
                MessageToast.show("Please Fill all the mandatory Fields!");
                return;
            }
            const oNewBed = {
                ID:sBedId,
                bedNo: sBedNumber,
                ward: sWard,
                status: sStatus
            }

            try{
                oModel.bindList('/Beds').create(oNewBed);
                MessageToast.show("New bed added successfully!");
                oModel.refresh();
                this.byId("idDialogAddBed").close();
                
            } catch(err){
                console.error(err);
                MessageToast.show("Error saving bed");
            }



        },

        //upload excel 
        // onUploadFile(oEvent){
        //     const  file = oEvent.getParameter('files')[0]; // get the selected file
        //     if(!file){
        //         MessageToast.show('Please select the File');
        //         return;
        //     }
        //     MessageToast.show(`file selected`);

        //     //create a file reader to read the file
        //     const fileReader = new FileReader();

        //     //when file is loaded , process it
        //     fileReader.onload= function(e){
        //         const data = e.target.result; // get the content of file
        //         const workBook = 
        //     }
        // }
        

    })
})