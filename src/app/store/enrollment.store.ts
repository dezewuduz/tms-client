import { computed, inject } from '@angular/core';
import {
  signalStore,
  withComputed,
  withMethods,
  patchState,
  withState,
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  updateEntity,
  addEntity,
  removeEntity,
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, concatMap, tap, catchError, switchMap, EMPTY } from 'rxjs';

import { EnrollmentService } from '../services/enrollment';
import { Enrollment } from '../models/enrollment.model';
import { LiveSyncService } from '../services/live-sync';

export const EnrollmentStore = signalStore(
  { providedIn: 'root' },

  withState({
    isLoading: false,
    error: null as string | null,
  }),

  withEntities<Enrollment>(),

  withComputed((store) => ({
    pendingCount: computed(() =>
      store.entities().filter(
        enrollment => enrollment.status === 'Pending'
      ).length
    ),
  })),

  withMethods((store, api = inject(EnrollmentService), sync = inject(LiveSyncService)) => ({

    loadEnrollments: rxMethod<void>(
      pipe(
        tap(() =>
          patchState(store, {
            isLoading: true,
            error: null,
          })
        ),
        concatMap(() =>
          api.getAll().pipe(
            tap((rows) =>
              patchState(
                store,
                setAllEntities(rows),
                { isLoading: false }
              )
            ),
            catchError((err) => {
              patchState(store, {
                isLoading: false,
                error: err.message,
              });
              return EMPTY;
            })
          )
        )
      )
    ),

    approveEnrollment: rxMethod<string>(
      pipe(
        tap((id) => {
          patchState(
            store,
            updateEntity({ id, changes: { status: 'Approved' } })
          );
        }),
        concatMap((id) =>
          api.approve(id).pipe(
            catchError(() => {
              patchState(
                store,
                updateEntity({ id, changes: { status: 'Pending' } })
              );
              patchState(store, {
                error: 'Server rejected the approval. Check enrollment constraints.',
              });
              return EMPTY;
            })
          )
        )
      )
    ),

    addEnrollment: rxMethod<Omit<Enrollment, 'id'>>(
      pipe(
        concatMap((newEnrollment) =>
          api.create(newEnrollment).pipe(
            tap((created) => patchState(store, addEntity(created))),
            catchError(() => {
              patchState(store, { error: 'Could not add enrollment.' });
              return EMPTY;
            })
          )
        )
      )
    ),

    updateEnrollment: rxMethod<{ id: string; changes: Partial<Enrollment> }>(
      pipe(
        tap(({ id, changes }) =>
          patchState(store, updateEntity({ id, changes }))
        ),
        concatMap(({ id, changes }) =>
          api.update(id, changes).pipe(
            catchError(() => {
              patchState(store, {
                error: 'Update failed — refresh to see current data.',
              });
              return EMPTY;
            })
          )
        )
      )
    ),

    deleteEnrollment: rxMethod<string>(
      pipe(
        tap((id) => patchState(store, removeEntity(id))),
        concatMap((id) =>
          api.delete(id).pipe(
            catchError(() =>
              api.getAll().pipe(
                tap((rows) => patchState(store, setAllEntities(rows)))
              )
            )
          )
        )
      )
    ),

    /**
     * Listens to the SignalR live sync stream and updates store state
     * automatically — no manual refresh, no polling.
     */
    listenForLiveUpdates: rxMethod<void>(
      pipe(
        tap(() => sync.connect()),
        switchMap(() => sync.events$),
        tap((event) => {
          patchState(
            store,
            updateEntity({ id: event.id, changes: { status: event.status } })
          );
        })
      )
    ),
  }))
);