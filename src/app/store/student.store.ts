import { inject } from '@angular/core';
import { signalStore, withMethods, patchState, withState } from '@ngrx/signals';
import { withEntities, setAllEntities, addEntity } from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, concatMap, tap, catchError, EMPTY } from 'rxjs';
import { StudentService, CreateStudentPayload } from '../services/student';
import { Student } from '../models/student.model';

export const StudentStore = signalStore(
  { providedIn: 'root' },

  withState({
    isLoading: false,
    error: null as string | null,
  }),

  withEntities<Student>(),

  withMethods((store, api = inject(StudentService)) => ({

    loadStudents: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        concatMap(() =>
          api.getAll().pipe(
            tap((rows) => patchState(store, setAllEntities(rows), { isLoading: false })),
            catchError((err) => {
              patchState(store, { isLoading: false, error: err.message });
              return EMPTY;
            })
          )
        )
      )
    ),

    addStudent: rxMethod<CreateStudentPayload>(
      pipe(
        concatMap((newStudent) =>
          api.create(newStudent).pipe(
            tap((created) => patchState(store, addEntity(created))),
            catchError(() => {
              patchState(store, { error: 'Could not add student.' });
              return EMPTY;
            })
          )
        )
      )
    ),
  }))
);