import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetPatient } from './components/getpatient/getpatient';
import { AddPatient } from './components/addpatient/addpatient';
import { EditPatient } from './components/editpatient/editpatient';

const routes: Routes = 
[  
  {
   path: '',
   redirectTo: 'getpatient',
   pathMatch: 'full'
  },
  {
    path: 'getpatient',
    component: GetPatient,
  },
  {
    path: 'addpatient',
    component: AddPatient
  },
  {
    path: 'editpatient/:id',
    component: EditPatient
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
