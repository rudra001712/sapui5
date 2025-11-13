
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.te.project1.controller.dashboard", {
        onInit() {
            //set tiles data===============
            this.loadDashboardCounts();
            //==============================

            // set piechart for bed status======
            this.bedStatusPiechart();
            //==================================

            const oModel = this.getOwnerComponent().getModel();

            // Fetch Patients data and also expand department details -- for v2 model

            //     oModel.read("/Patients",{
            //         urlParameters:{
            //             "$expand":"department" // include department info with each patient
            //         },
            //         success: function(oData){
            //             // Step 1: Create an object to hold counts per department
            //             const  counts={};

            //             // Step 2: Loop through each patient
            //             oData.results.forEach((p)=>{
            //                 // If department exists, use its name, otherwise mark as "Unknown"
            //                 const dept = p.department ? p.department.name : "UnKnown" ;

            //                 // Count patients per department
            //                 counts[dept] = (counts[dept] || 0) + 1;
            //                 /*  finall y count will be like:
            //                 {
            //                     "Cardiology": 2,
            //                     "Neurology": 1,
            //                     "Orthopedics": 1,
            //                     "Pediatrics": 1
            //                 } */
            //             })
            //             // Step 3: Convert the object {deptName: count} → array of objects
            //                 const chartData = [];
            //                 for(let dept in counts){
            //                     chartData.push({
            //                         department: dept,
            //                         count: counts[dept]
            //                     });
            //                 }

            //                 // Update existing model instead of creating a new one
            // oChartModel.setData({ PatientsByDepartment: chartData });

            //         }.bind(this),
            //         error:function(oError){
            //            // Handle errors (backend not reachable, etc.)
            //             console.error("Error while fetching patients", oError);
            //         }
            //     })


            // for v4 model
            const oPatientBinding = oModel.bindList("/Patients", undefined, undefined, undefined, {
                $expand: "department"
            });
            oPatientBinding.requestContexts().then((aContexts) => {
                // Convert contexts → plain JS objects
                const aPatients = aContexts.map(ctx => ctx.getObject()); //now aPatients conatins all patients

                const counts = {};
                aPatients.forEach((p) => {
                    const dept = p.department ? p.department.name : "UnKnown";
                    counts[dept] = (counts[dept] || 0) + 1;
                });

                // Step 2: Convert counts into array for chart
                const chartData = Object.keys(counts).map(dept => ({
                    department: dept,
                    count: counts[dept]
                }));

                const oChartModel = new JSONModel({
                    PatientByDepartment: chartData
                });
                this.getView().setModel(oChartModel, 'chart')

            });

        },
        onAfterRendering: function () {
            // for column chart
            const oVizFrame = this.byId("idPtByDept");
            const oPopOver = this.byId("idPopOver");

            if (oVizFrame && oPopOver) {
                oPopOver.connect(oVizFrame.getVizUid());
            }


            // for pie chart
             const oPieVizFrame = this.byId('idPie');
             const oPiePopver = this.byId('idPiePopover');

             if(oPiePopver && oPieVizFrame) {
                oPiePopver.connect(oPieVizFrame.getVizUid())
             }
        },
        // load count of patient , beds and admission for tiles
        loadDashboardCounts() {
            //set dashBoard model
            const oDashboardModel = new JSONModel({
                totalActivePatient: 0,
                totalAvailableBeds: 0,
                newAdmissionsToday: 0,
            });
            this.getView().setModel(oDashboardModel, 'dashboard');


            const oModel = this.getOwnerComponent().getModel();

            // --- Bind Patients, Beds, Admissions --- this is one method beginner freindly
            // const oPatientBindings = oModel.bindList('/Patients');
            // oPatientBindings.requestContexts().then(aContexts => {
            //     const aPatients = aContexts.map(oCtx => oCtx.getObject());
            //     // const aPatients = oPatientContexts.map(ctx=>ctx.getObject());
            //     // 1. Active Patients = not discharged
            //     const activePatients = aPatients.filter(p => p.status !== 'Discharged').length;
            //     oDashboardModel.setProperty('/totalActivePatient', activePatients)
            //  });
            //=======================================================================================

            // --- Bind Patients, Beds, Admissions --- this is second method 
            const oPatientBindings = oModel.bindList('/Patients');
            const oBedsBinding = oModel.bindList('/Beds');
            const oAdmissionBindings = oModel.bindList('/Admissions');

            Promise.all([
                oPatientBindings.requestContexts(),
                oBedsBinding.requestContexts(),
                oAdmissionBindings.requestContexts()
            ]).then(([aPatientCtx, aBedsCtx, aAdmissionCtx]) => {
                const aPatients = aPatientCtx.map(p=>p.getObject());
                const aBeds = aBedsCtx.map(b=>b.getObject());
                const aAddmissions = aAdmissionCtx.map(a=>a.getObject());

                // 1. Active Patients = not discharged
                const activePatients = aPatients.filter(p => p.status !== 'Discharged').length;

                // 2. Available Beds = Free
                const freeBeds = aBeds.filter(b => b.status == 'Free').length;

                // 3. New Admissions Today
                const today = new Date().toISOString().split('T'[0]);
                const todaysAdmission  = aAddmissions.filter(a => a.admitAt && a.admitAt.startsWith(today)).length

                //set data to dashboard model
                oDashboardModel.setProperty('/totalActivePatient',activePatients);
                oDashboardModel.setProperty('/totalAvailableBeds',freeBeds);
                oDashboardModel.setProperty('/newAdmissionsToday',todaysAdmission);
            })
            

       

        },


        // pie chart for bed status
        bedStatusPiechart(){
            const oModel = this.getOwnerComponent().getModel();

            const oBedsBindings = oModel.bindList('/Beds');
            oBedsBindings.requestContexts().then(aContexts => {
                const aBeds = aContexts.map(oCtx => oCtx.getObject());

                // Count beds by status
                let bedCounts = {};
                aBeds.forEach(bed => {
                    bedCounts[bed.status] = (bedCounts[bed.status] || 0) + 1
                })

                // Convert to array for chart
                const pieChartData = Object.keys(bedCounts).map(status =>({
                    status: status,
                    count: bedCounts[status]
                }))

                //set model
                const oPieChartModel = new JSONModel({
                    BedStatusData:pieChartData
                });
                this.getView().setModel(oPieChartModel,'pieModel')
            })
        }
    });
});