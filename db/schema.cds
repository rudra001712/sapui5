namespace hospital;

// ------------------------
// Enum / Value Help
// ------------------------
type BedStatus : String enum {
  Free        = 'Free';
  Occupied    = 'Occupied';
  Maintenance = 'Maintenance';
}

type AdmissionStatus : String enum {
  Active      = 'Active';
  Discharged  = 'Discharged';
}

// ------------------------
// Entities
// ------------------------

entity Patients {
  key ID       : String(10);
  firstName    : String(50);
  lastName     : String(50);
  age          : Integer;
  gender       : String(10);
  status   : String enum { 
               Admitted; 
               Discharged; 
               Under_Treatment 
             };  // Will expose VH
  department : Association to Departments;
  admissions   : Composition of many Admissions on admissions.patient = $self; // NEW
}

entity Beds {
  key ID       : String(10);
  bedNo        : String(10);
  ward         : String(50);
  status       : BedStatus;
}

entity Admissions {
  key ID       : String(10);
  patient      : Association to Patients;  // Relation to Patients
  bed          : Association to Beds;      // Relation to Beds
  admitAt      : DateTime;
  status       : AdmissionStatus;
}

entity Departments {
  key ID   : String(10);
  name     : String;
}