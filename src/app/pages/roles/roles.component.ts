import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AsyncPipe } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { RoleService } from '../../services/auth/role.service';
import { AuthService } from '../../services/auth/auth.service';
import { RoleCreateRequest } from '../../models/auth/role-create-request';
import { RoleFormComponent } from '../../components/role-form/role-form.component';
import { RoleListComponent } from '../../components/role-list/role-list.component';

@Component({
  selector: 'app-role',
  imports: [RoleFormComponent, RoleListComponent, MatInputModule, AsyncPipe, MatSelectModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent {
  roleService = inject(RoleService);
  authService = inject(AuthService);
  stackBar = inject(MatSnackBar)
  createErrorMessage = ''
  assignErrorMessage = ''
  deleteErrorMessage = ''
  role: RoleCreateRequest = {} as RoleCreateRequest
  roles$ = this.roleService.getRoles()
  users$ = this.authService.getAll()
  selectedUser: string = ''
  selectedRole: string = ''

  createRole(role: RoleCreateRequest){
    this.roleService.createRole(role).subscribe({
      next:(response: {message: string}) => {
        this.roles$ = this.roleService.getRoles()
        this.stackBar.open('Role Created Successfully', "Ok", {
          duration: 3000
        })
      },
      error:(error) => {
        if(error.status == 400){
          this.createErrorMessage = error.error.message
        }
      }
    })
  }

  deleteRole(id: string) {
    this.roleService.deleteRole(id).subscribe({
      next:(response: {message: string}) => {
        this.roles$ = this.roleService.getRoles()
        this.stackBar.open('Role Delete Successfully', "Ok", {
          duration: 3000
        })
      },
      error:(error) => {
        if(error.status == 400){
          this.deleteErrorMessage = error.error.message
        }
      }
    })
  }

  assignRole() {
    this.roleService.assignRole(this.selectedUser, this.selectedRole).subscribe({
      next:() => {
        this.roles$ = this.roleService.getRoles()
        this.stackBar.open('Role Delete Successfully', "Ok", {
          duration: 3000
        })
      },
      error:(error) => {
        if(error.status == 400){
          this.assignErrorMessage = error.error.message
        }
      }
    })
  }
}