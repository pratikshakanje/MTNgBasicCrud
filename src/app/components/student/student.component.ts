import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from 'src/app/model/stdInterface';
import { UuidService } from 'src/app/service/uuid.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  isInEditMode: boolean = false;

  @ViewChild('fname') fnameRef !: ElementRef;
  @ViewChild('lname') lnameRef !: ElementRef;
  @ViewChild('email') emailRef !: ElementRef;
  @ViewChild('contact') contactRef !: ElementRef;
  @ViewChild('isActive') isActiveRef !: ElementRef;

  editId!: string;

  stdArr: Istd[] = [
    {
      stdId: "1",
      fname: "Pratiksha",
      lname: "kanje",
      email: "pratu@gmail.com",
      contact: 9049905151,
      isActive: true
    },
    {
      stdId: "2",
      fname: "Akanksha",
      lname: "kanje",
      email: "aku@gmail.com",
      contact: 9045678967,
      isActive: true
    },
    {
      stdId: "3",
      fname: "Chetan",
      lname: "kanje",
      email: "chetan@gmail.com",
      contact: 8765433456,
      isActive: false
    },
    {
      stdId: "4",
      fname: "Pratik",
      lname: "Gaikwad",
      email: "pratik@gmail.com",
      contact: 9876545987,
      isActive: true
    },
    {
      stdId: "5",
      fname: "Abhinav",
      lname: "Sonawane",
      email: "abhi@gmail.com",
      contact: 9445678956,
      isActive: false
    }

  ]

  constructor(private _uuidService: UuidService) { }

  ngOnInit(): void {
  }

  onStdAdd() {
    let newObj: Istd = {
      stdId: this._uuidService.getuuid(),
      fname: this.fnameRef.nativeElement.value,
      lname: this.lnameRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      isActive: this.isActiveRef.nativeElement.value === "active"
    }

    this.stdArr.push(newObj);

    this.onReset()

    this._uuidService.snackbar('Student created successfully!!!')
  }

  onStdEdit(std: Istd) {
    this.fnameRef.nativeElement.value = std.fname;
    this.lnameRef.nativeElement.value = std.lname;
    this.emailRef.nativeElement.value = std.email;
    this.contactRef.nativeElement.value = std.contact;
    this.isActiveRef.nativeElement.value = std.isActive ? 'active' : 'inActive';

    this.isInEditMode = true;

    this.editId = std.stdId;
  }

  onStdUpdate() {
    let updateObj: Istd = {
      stdId: this.editId,
      fname: this.fnameRef.nativeElement.value,
      lname: this.lnameRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      isActive: this.isActiveRef.nativeElement.value === 'active'
    }

    const updateId = this.stdArr.findIndex(u => u.stdId === this.editId)

    this.stdArr[updateId] = updateObj;

    this.onReset()

    this._uuidService.snackbar('Student updated successfully!!!')
  }

  onStdDelete(id: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this student!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const getInd = this.stdArr.findIndex(d => d.stdId === id)

        this.stdArr.splice(getInd, 1)

        this._uuidService.snackbar('Student deleted successfully!!!')

      }

    })
  }
  onReset() {
    this.fnameRef.nativeElement.value = '';
    this.lnameRef.nativeElement.value = '';
    this.emailRef.nativeElement.value = '';
    this.contactRef.nativeElement.value = '';
    this.isActiveRef.nativeElement.value = '';

    this.isInEditMode = false;
  }

  onUpdateCheckbox(std: Istd) {
    std.isActive = !std.isActive;

    this._uuidService.snackbar('Checkbox updated successfully!!!')
  }

}
