import { Component, Input, OnInit } from '@angular/core';
import { Imovies } from '../../model/movie';
import { movieArray } from '../../const/movie';





@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
 @Input() moviesArr:Array<Imovies>=[]
  constructor() { }

  ngOnInit(): void {
  //API Call to fetch MOVIE_DATA
    this.moviesArr = movieArray
  }

}
