import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './login/sign-up.component';
import { FooterComponent } from './footer/footer.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserComponent } from './user/user.component';
import { RoleComponent } from './role/role.component';
import { CourseComponent } from './course/course.component';
import { SubjectComponent } from './subject/subject.component';
import { StudentComponent } from './student/student.component';
import { CollegeComponent } from './college/college.component';
import { FacultyComponent } from './faculty/faculty.component';
import { TimetableComponent } from './timetable/timetable.component';
import { MarksheetComponent } from './marksheet/marksheet.component';
import { TimetableListComponent } from './timetable/timetable-list.component';
import { CourseListComponent } from './course/course-list.component';
import { StudentListComponent } from './student/student-list.component';
import { SubjectListComponent } from './subject/subject-list.component';
import { CollegeListComponent } from './college/college-list.component';
import { RoleListComponent } from './role/role-list.component';
import { UserListComponent } from './user/user-list.component';
import { MarksheetListComponent } from './marksheet/marksheet-list.component';
import { FacultyListComponent } from './faculty/faculty-list.component';

import { ChangePasswordComponent } from './user/change-password.component';
import { MyprofileComponent } from './user/myprofile.component';

import { MarksheetMeritListComponent } from './marksheet/marksheet-merit-list.component';
import { JasperComponent } from './jasper/jasper.component';
import { GetmarksheetComponent } from './marksheet/getmarksheet.component';
import { ForgetPasswordComponent } from './login/forget-password.component';
import { CommandmodelComponent } from './commandmodel/commandmodel.component';
import { CommandmodellistComponent } from './commandmodel/commandmodellist.component';
import { EventregistrationComponent } from './eventregistration/eventregistration.component';
import { EventregistrationListComponent } from './eventregistration/eventregistration-list.component';
import { BankaccountListComponent } from './bankaccount/bankaccount-list.component';
import { BankaccountComponent } from './bankaccount/bankaccount.component';
import { TourpackageComponent } from './tourpackage/tourpackage.component';
import { TourpackageListComponent } from './tourpackage/tourpackage-list.component';
import { FilterssortingComponent } from './filterssorting/filterssorting.component';
import { FilterssortingListComponent } from './filterssorting/filterssorting-list.component';
import { QrscannerComponent } from './qrscanner/qrscanner.component';
import { QrscannerListComponent } from './qrscanner/qrscanner-list.component';




const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'welcome'
  },

  {
    path: 'welcome',
    component: WelcomeComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'signup',
    component: SignUpComponent
  },

  {
    path: 'footer',
    component: FooterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent
  },

  {
    path: 'user',
    component: UserComponent
  },

  {
    path: 'user/:id',
    component: UserComponent
  },

  {
    path: 'userList',
    component: UserListComponent
  },
  {
    path: 'role',
    component: RoleComponent
  },
  {
    path: 'role/:id',
    component: RoleComponent
  },
  {
    path: 'roleList',
    component: RoleListComponent
  },
  {
    path: 'college',
    component: CollegeComponent
  },
  {
    path: 'college/:id',
    component: CollegeComponent
  },
  {
    path: 'collegeList',
    component: CollegeListComponent
  },
  {
    path: 'subject',
    component: SubjectComponent
  },
  {
    path: 'subjectList',
    component: SubjectListComponent
  },
  {
    path: 'subject/:id',
    component: SubjectComponent
  },
  {
    path: 'student',
    component: StudentComponent
  },
  {
    path: 'student/:id',
    component: StudentComponent
  },
  {
    path: 'studentList',
    component: StudentListComponent
  },
  {
    path: 'course',
    component: CourseComponent
  },
  {
    path: 'course/:id',
    component: CourseComponent
  },
  {
    path: 'courseList',
    component: CourseListComponent
  },
  {
    path: 'faculty',
    component: FacultyComponent
  },

  {
    path: 'faculty/:id',
    component: FacultyComponent
  },

  {
    path: 'facultyList',
    component: FacultyListComponent
  },

  {
    path: 'marksheet',
    component: MarksheetComponent
  },

  {
    path: 'marksheet/:id',
    component: MarksheetComponent
  },

  {
    path: 'marksheetList',
    component: MarksheetListComponent
  },

  {
    path: 'marksheetmeritList',
    component: MarksheetMeritListComponent
  },
  {
    path: 'getmarksheet',
    component: GetmarksheetComponent
  },

  {
    path: 'timetable',
    component: TimetableComponent
  },
  {
    path: 'timetableList',
    component: TimetableListComponent
  },
  {
    path: 'timetable/:id',
    component: TimetableComponent
  },


  {
    path: 'CommandModel',
    component: CommandmodelComponent
  },
  {
    path: 'CommandModellist',
    component: CommandmodellistComponent
  },
  {
    path: 'CommandModel/:id',
    component: CommandmodelComponent
  },

  {
    path: 'changepassword',
    component: ChangePasswordComponent
  },

  {
    path: 'myprofile',
    component: MyprofileComponent
  },
  {
    path: 'myprofile/:id',
    component: MyprofileComponent
  },

  {
    path: 'forgetPassword',
    component: ForgetPasswordComponent
  },

  {
    path: 'jasper',
    component: JasperComponent
  },

  {
    path: 'event',
    component: EventregistrationComponent
  },
  {
    path: 'eventList',
    component: EventregistrationListComponent
  },
  {
    path: 'event/:id',
    component: EventregistrationComponent
  },

  {
    path: 'bank',
    component: BankaccountComponent
  },
  {
    path: 'bankList',
    component: BankaccountListComponent
  },
  {
    path: 'bank/:id',
    component: BankaccountComponent
  },

  {
    path: 'tour',
    component: TourpackageComponent
  },
  {
    path: 'tourList',
    component: TourpackageListComponent
  },
  {
    path: 'tour/:id',
    component: TourpackageComponent
  },

  {
    path: 'filterssorting',
    component: FilterssortingComponent
  },
  {
    path: 'filterssortingList',
    component: FilterssortingListComponent
  },
  {
    path: 'filterssorting/:id',
    component: FilterssortingComponent
  },

  {
    path: 'qrscanner',
    component: QrscannerComponent
  },
  {
    path: 'qrscannerlist',
    component: QrscannerListComponent
  },
  {
    path: 'qrscanner/:id',
    component: QrscannerComponent
  },




];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]

})
export class AppRoutingModule { }
