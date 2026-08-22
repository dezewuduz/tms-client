import { signalStore, withMethods, withState, patchState } from '@ngrx/signals';
import { withEntities, removeEntity, setAllEntities } from '@ngrx/signals/entities';
import { Course } from '../models/course.model';
import { inject } from '@angular/core';
import { catchError, EMPTY, tap } from 'rxjs';
import { CourseService } from '../services/course.service';

export const CourseStore = signalStore(
  { providedIn: 'root' },
  withEntities<Course>(),
  withState({ error: null as string | null, isLoading: false }),
  withMethods((store, svc = inject(CourseService)) => ({
    loadCourses() {
      patchState(store, { isLoading: true, error: null });
      svc.getAll().pipe(
        tap((courses) => patchState(store, setAllEntities(courses), { isLoading: false })),
        catchError((err) => {
          patchState(store, { isLoading: false, error: 'Could not load courses.' });
          return EMPTY;
        })
      ).subscribe();
    },

    deleteCourse(id: number) {
      const previousSnapshot = store.entities();
      patchState(store, removeEntity(id));

      svc.delete(id).pipe(
        catchError(err => {
          patchState(store, setAllEntities(previousSnapshot));
          patchState(store, {
            error: 'Cannot delete course: active student enrollments exist.'
          });
          return EMPTY;
        })
      ).subscribe();
    }
  }))
);