const cds = require('@sap/cds');
const { uuid } = cds.utils; 

// module.exports = async function () {
// this.on('totalCost', async function (req) {

//   debugger;
//   const patientId = req.data.patientIdId;
//   console.log("patientId:", patientId);

//   const visits = await SELECT.from('Visit').where({ patientId: patientId });
//   console.log("visits:", visits);
//   let sum = 0;
//   for (let v of visits) {
//     sum += Number(v.totalCost);
//   }
//   console.log("SUM =", sum);
//   return { totalCost: sum };
// });

// this.before('CREATE', 'patient', req => {
//   debugger;
//   if (!req.data.patientName) {
//     req.error(400, "Name is required");
//   }

// })

// this.on('CREATE', 'Patient', (req, next) => {
//   debugger;
//   return next()
// })

// this.after('CREATE', 'Patient', (req) => {
//   debugger;
// })


// module.exports = async function () {
//   const { patient } = this.entities;
//   this.before("CREATE", "patient.drafts", async (req) => {
//     debugger;
//     const random4 = Math.floor(1000 + Math.random() * 9000);
//     req.data.patientId = `PEOL${random4}`;
//   });


//   this.before("CREATE", "patient", (req) => {
//     debugger;
//     if (!req.data.patientName || req.data.patientName.length <= 4) {
//       req.error(400, "Name must be at least 4 characters");
//     }
//     if (!req.data.patientPhoneNo || !/^\d{10}$/.test(req.data.patientPhoneNo)) {
//     req.error(400, "Phone no. must be 10 digits");
//     }
//     console.log(req.data.patientPhoneNo,req.data.patientPhoneNo?.length)
//   });

  
  // this.on("CREATE", patient.drafts, async (req, next) => {
  //   debugger
  //   console.log("ON CREATE");
  //   return next();  
  // });

  
  //  this.after("CREATE", patient.drafts, (data) => {
  //   debugger
  //  console.log("AFTER CREATE: Row created:", data);
  // });


    // this.before("READ", patient, (req) => {
    //   debugger 
    //       console.log("BEFORE READ");
    //         });

    // this.on("READ", "patient", async (req, next) => {
    // debugger
    //   console.log("ON READ");
    //   return next(); // Continue default SELECT
    // });

  // this.after("READ", "patient", (rows) => {
  //   debugger
  //   console.log("AFTER READ");
  //   rows.forEach(r => {
  //     if (r.patientPhoneNo) r.patientPhoneNo = "xxxx-xxxx-xx";
  //   });
  //   return rows;
  // });

  // // this.before("UPDATE", patient.drafts, (req) => {
  // //   debugger
  //   console.log("BEFORE UPDATE");
  //   if (req.data.patientName && req.data.patientName.length < 4) {
  //     req.error(400, "Name must be at least 4 characters");
  //   }
  // });

  // this.on("UPDATE", "patient", async (req, next) => {
  //   debugger
  //   console.log("ON UPDATE");
  //   return next();  // continue execution
  // });

  // this.after("UPDATE", "patient", (data) => {
    // debugger
  //   console.log("AFTER UPDATE: Updated Data:", data);
  // });

  // this.before("DELETE", "patient", (req) => {
    // debugger
  //   console.log("BEFORE DELETE");
  //  });

  // this.on("DELETE", "patient", async (req, next) => {
  //   debugger
  //   console.log("ON DELETE");
  //   return next();
  // });

  
  // this.after("DELETE", "patient", (data) => {
    // debugger
  //   console.log("AFTER DELETE: Deleted", data);
  // });

module.exports = cds.service.impl(function () {
  //  debugger

  const generateId = () => "PEOL" + Math.floor(1000 + Math.random() * 9000);

  // SAVE (Real entity)
  this.on('createpatient', async req => {
    debugger
    const { Name, Phone } = req.data;

    const newId = generateId();

    await INSERT.into('patient').entries({
      patientId: newId,
      patientName: Name,
      patientPhoneNo: Phone
    });

    return { value: "saved" };
  });

  this.on("createpatientdraft1", async (req) => {
    debugger;

    const { Name, Phone } = req.data;

    // Generate PEOLxxxx draft id
    const draftId = generateId();

    // Generate UUID ONLY for DraftAdministrativeData
    const draftUUID = uuid();

    // Insert into CAP standard Admin Draft Table
    debugger
    await INSERT.into("DRAFT_DRAFTADMINISTRATIVEDATA").entries({
      DraftUUID: draftUUID
      // CreationDateTime: new Date().toISOString(),
      // // CreatedByUser: req.user.id,
      // // LastChangedDateTime: new Date().toISOString(),
      // // LastChangedByUser: req.user.id,
      // // InProcessByUser: req.user.id,
      // DraftIsCreatedByMe: true,
      // DraftIsProcessedByMe: true
    });


    // Insert into your custom draft table
    
    debugger
    await INSERT.into("MYSERVICE_PATIENT_DRAFTS").entries({
      patientId: draftId,
      patientName: Name,
      patientPhoneNo: Phone,
      // Status: "unverified",
      DraftAdministrativeData_DraftUUID: draftUUID   // <── IMPORTANT
    });

    return {
      value: "Draft Saved Successfully",
      draftId: draftId,
      adminUUID: draftUUID
    };
  })

      //ajax



module.exports = cds.service.impl(srv => {
    
    srv.on("createpatient", async (req) => {
      debugger
        const { ID, Name, Phone } = req.data;
        console.log("Final Save:", req.data);

        return "Saved Successfully";
    });
   
    srv.on("createpatientdraft1", async (req) => {
      debugger
        const { ID, Name, Phone } = req.data;
        console.log("Draft:", req.data);

        return "Draft Saved";
    });

    srv.on("cancelpatient", async (req) => {
      debugger
        const { ID } = req.data;
        console.log("Cancel:", ID);

        return "Cancel Successful";
    });

});





});

