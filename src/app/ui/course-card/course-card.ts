import { Component, inject, input, output } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Course } from "../../models/course.model";
import { AuthService } from "../../services/auth";

@Component({
  selector: "tms-course-card",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./course-card.html",
  styleUrl: "./course-card.scss",
})
export class CourseCard {
  auth = inject(AuthService);
  course = input.required<Course>();
  enrollClicked = output<Course>();
  deleteClicked = output<Course>();
}