import { Component } from '@angular/core';

@Component({
  selector: 'app-courses-list',
  imports: [],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css'
})
export class CoursesList {
    title: string = "Courses";
    courses = [
      {
        id: 1,
        title: "Intro to angular",
        description: "pra noob",
        price: 299,
        date: Date(),
        soldOut: true,
        image: "angular-logo.png"
      },
      {
        id: 2,
        title: "advanced to angular",
        description: "pra noob",
        price: 299,
        date: Date(),
        soldOut: true,
        image: "angular-logo.png"
      },
    ]
    viewDetails(title: string): void {
      alert(`details of ${title}`)
    }
}
