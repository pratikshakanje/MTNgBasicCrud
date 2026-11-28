import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { title } from 'process';
import { Ipost } from 'src/app/model/postInteface';
import { UuidService } from 'src/app/service/uuid.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  isInEditMode: boolean = false;

  @ViewChild('title') titleRef !: ElementRef;
  @ViewChild('content') contentRef !: ElementRef;

  editId !: string

  postArr: Ipost[] = [
    {
      "id": "1",
      "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      "content": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
    },
    {
      "id": "2",
      "title": "qui est esse",
      "content": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
    },
    {
      "id": "3",
      "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      "content": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    },
    {
      "id": "4",
      "title": "eum et est occaecati",
      "content": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
    },
    {
      "id": "5",
      "title": "nesciunt quas odio",
      "content": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
    }
  ]
  constructor(private _uuidService: UuidService) { }

  ngOnInit(): void {
  }

  onAddPost() {
    let newObj: Ipost = {
      id: this._uuidService.getuuid(),
      title: this.titleRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
    }

    this.postArr.unshift(newObj)

    this.onReset()

    this._uuidService.snackbar('Post created successfully!!!')
  }

  onEditPost(post: Ipost) {
    this.titleRef.nativeElement.value = post.title;
    this.contentRef.nativeElement.value = post.content;

    this.isInEditMode = true;

    this.editId = post.id;
  }

  onUpdatePost() {
    let updateObj: Ipost = {
      id: this.editId,
      title: this.titleRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
    }

    const getInd = this.postArr.findIndex(u => u.id === this.editId)

    this.postArr[getInd] = updateObj;

    this.onReset()

    this._uuidService.snackbar('Post updated successfully!!!')
  }

  onDeletePost(id: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this post!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const deleteInd = this.postArr.findIndex(d => d.id === id)

        this.postArr.splice(deleteInd, 1)

        this._uuidService.snackbar('Post deleted successfully!!!')
      }
    })
  }

  onReset() {
    this.titleRef.nativeElement.value = '';
    this.contentRef.nativeElement.value = '';

    this.isInEditMode = false;
  }
}
