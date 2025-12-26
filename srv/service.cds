using db from '../db/schema';

service myservice {
    @odata.draft.enabled
    entity patient as projection on db.patient;
    entity visit  as projection on db.Visit;

    function totalCost(patientIdId: String(20)) returns String(20);


    // function createpatient(
    //     ID : String(20),
    //     Name : String(30),
    //     Phone : String(10)
    // ) returns String;

    // function createpatientdraft1(
    //     ID : String(20),
    //     Name : String(30),
    //     Phone : String(10)
    // ) returns String;

   action createpatient(
        ID    : String(20),
        Name  : String(30),
        Phone : String(10)
    ) returns String;

    action createpatientdraft1(
        ID    : String(20),
        Name  : String(30),
        Phone : String(10)
    ) returns String;

    action cancelpatient(
        ID    : String(20)
    ) returns String;

}
