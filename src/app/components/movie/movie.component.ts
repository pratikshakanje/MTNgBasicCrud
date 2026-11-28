import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Imovie } from 'src/app/model/movieInterface';
import { UuidService } from 'src/app/service/uuid.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss']
})
export class MovieComponent implements OnInit {

  isInEditMode: boolean = false;

  @ViewChild('movieName') movieNameRef !: ElementRef;
  @ViewChild('movieImg') movieImgRef !: ElementRef;
  @ViewChild('movieDescription') movieDescriptionRef !: ElementRef;
  @ViewChild('movieRating') movieRatingRef !: ElementRef;
  @ViewChild('releasedAt') releasedAtRef !: ElementRef;

  editId !: string;

  movieArr: Imovie[] = [
    {
      movieId: "1",
      movieName: 'Avengers Endgame',
      movieImg: 'https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg',
      movieDescription: 'Superheroes fight to save the universe.',
      movieRating: 5,
      releasedAt: '2019-04-26T10:00',
      updatedAt: ''
    },
    {
      movieId: "2",
      movieName: 'Avatar',
      movieImg: 'https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg',
      movieDescription: 'A marine explores the world of Pandora.',
      movieRating: 5,
      releasedAt: '2009-12-18T10:00',
      updatedAt: ''
    },
    {
      movieId: "3",
      movieName: 'Titanic',
      movieImg: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
      movieDescription: 'A romantic story aboard the Titanic ship.',
      movieRating: 5,
      releasedAt: '1997-12-19T10:00',
      updatedAt: ''
    }
  ]

  constructor(private _uuidService: UuidService) { }

  ngOnInit(): void {
  }

  onAddMovie() {
    let newObj: Imovie = {
      movieId: this._uuidService.getuuid(),
      movieName: this.movieNameRef.nativeElement.value,
      movieImg: this.movieImgRef.nativeElement.value,
      movieDescription: this.movieDescriptionRef.nativeElement.value,
      movieRating: this.movieRatingRef.nativeElement.value,
      releasedAt: this.releasedAtRef.nativeElement.value,
      updatedAt: ''
    }

    this.movieArr.unshift(newObj)

    this.onReset()

    this._uuidService.snackbar('Movie created successfully!!!')
  }

  onEditMovie(movie: Imovie) {
    this.movieNameRef.nativeElement.value = movie.movieName;
    this.movieImgRef.nativeElement.value = movie.movieImg;
    this.movieDescriptionRef.nativeElement.value = movie.movieDescription;
    this.movieRatingRef.nativeElement.value = movie.movieRating;
    this.releasedAtRef.nativeElement.value = movie.releasedAt;

    this.isInEditMode = true;

    this.editId = movie.movieId;
  }

  onUpdateMovie() {
    let updateObj: Imovie = {
      movieId: this.editId,
      movieName: this.movieNameRef.nativeElement.value,
      movieImg: this.movieImgRef.nativeElement.value,
      movieDescription: this.movieDescriptionRef.nativeElement.value,
      movieRating: this.movieRatingRef.nativeElement.value,
      releasedAt: this.releasedAtRef.nativeElement.value,
      updatedAt: new Date().toISOString().slice(0, 16)
    }

    const getInd = this.movieArr.findIndex(u => u.movieId === this.editId)

    this.movieArr[getInd] = updateObj;

    this.onReset()

    this._uuidService.snackbar('Movie updated successfully!!!')
  }

  onDeleteMovie(id: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this movie!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const getIndex = this.movieArr.findIndex(d => d.movieId === id)

        this.movieArr.splice(getIndex, 1)

        this._uuidService.snackbar('Movie  deleted successfully!!!')
      }
    })
  }

  onReset() {
    this.movieNameRef.nativeElement.value = '';
    this.movieImgRef.nativeElement.value = '';
    this.movieDescriptionRef.nativeElement.value = '';
    this.movieRatingRef.nativeElement.value = '';
    this.releasedAtRef.nativeElement.value = '';

    this.isInEditMode = false
  }

}
