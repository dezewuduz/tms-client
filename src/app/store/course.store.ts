import { signalStore, withMethods, withState, patchState } from '@ngrx/signals';
import { withEntities, removeEntity, setAllEntities } from '@ngrx/signals/entities';
import { Course } from '../models/course.model'; // whatever your course type is
import { inject } from '@angular/core';
import { catchError, EMPTY } from 'rxjs';
import { CourseService } from '../services/course.service';

export const CourseStore = signalStore(
  { providedIn: 'root' },
  withEntities<Course>(),
  withState({ error: null as string | null }),
  withMethods((store, svc = inject(CourseService)) => ({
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