import {
    collection,
    doc,
    onSnapshot,
    query,
    where,
    addDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    writeBatch,
    serverTimestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'

const list = (snapshot) =>
    snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
    }))

// Students only see approved vendors
export function subscribeToVendors(onData, onError) {
    const q = query(
        collection(db, 'vendors'),
        where('approved', '==', true)
    )

    return onSnapshot(
        q,
        (snapshot) => onData(list(snapshot)),
        onError
    )
}

// Subscribe to a single vendor
export function subscribeToVendor(vendorId, onData, onError) {
    return onSnapshot(
        doc(db, 'vendors', vendorId),
        (snap) =>
            onData(
                snap.exists()
                    ? {
                        id: snap.id,
                        ...snap.data(),
                    }
                    : null
            ),
        onError
    )
}

// Vendor dashboard: get current user's vendor
export function subscribeToMyVendor(uid, onData, onError) {
    const q = query(
        collection(db, 'vendors'),
        where('ownerUid', '==', uid)
    )

    return onSnapshot(
        q,
        (snapshot) => onData(list(snapshot)[0] ?? null),
        onError
    )
}

// Admin panel: pending vendor applications
export function subscribeToPendingVendors(onData, onError) {
    const q = query(
        collection(db, 'vendors'),
        where('approved', '==', false)
    )

    return onSnapshot(
        q,
        (snapshot) => onData(list(snapshot)),
        onError
    )
}

// Student applies to become a vendor
export function applyAsVendor(
    user,
    { name, location, openHours }
) {
    return addDoc(collection(db, 'vendors'), {
        name,
        location,
        openHours,
        isOpen: false,
        approved: false,
        ownerUid: user.uid,
        createdAt: serverTimestamp(),
    })
}

// Admin approves vendor
export async function approveVendor(vendor) {
    const batch = writeBatch(db)

    batch.update(
        doc(db, 'vendors', vendor.id),
        {
            approved: true,
        }
    )

    batch.update(
        doc(db, 'users', vendor.ownerUid),
        {
            role: 'vendor',
        }
    )

    await batch.commit()
}

// Toggle vendor open/closed
export const setVendorOpen = (vendorId, isOpen) =>
    updateDoc(
        doc(db, 'vendors', vendorId),
        { isOpen }
    )

// Menu subscription
export function subscribeToMenu(
    vendorId,
    onData,
    onError
) {
    return onSnapshot(
        collection(db, 'vendors', vendorId, 'menu'),
        (snapshot) =>
            onData(
                snapshot.docs.map((d) => ({
                    id: d.id,
                    vendorId,
                    ...d.data(),
                }))
            ),
        onError
    )
}

// Add menu item
export async function addMenuItem(
    vendorId,
    item
) {
    const ref = doc(
        collection(
            db,
            'vendors',
            vendorId,
            'menu'
        )
    )

    await setDoc(ref, {
        ...item,
        photoUrl: item.photoUrl || null,
        available: true,
    })
}

// Enable / disable item
export const setItemAvailable = (
    vendorId,
    itemId,
    available
) =>
    updateDoc(
        doc(
            db,
            'vendors',
            vendorId,
            'menu',
            itemId
        ),
        { available }
    )

// Delete item
export const deleteMenuItem = (
    vendorId,
    itemId
) =>
    deleteDoc(
        doc(
            db,
            'vendors',
            vendorId,
            'menu',
            itemId
        )
    )

export async function seedDemoData(vendors) {
    const batch = writeBatch(db)

    for (const { menu, id, ...vendor } of vendors) {

        batch.set(
            doc(db, 'vendors', id),
            {
                ...vendor,
                approved: true,
                ownerUid: null,
            }
        )

        for (const { id: itemId, ...item } of menu) {
            batch.set(
                doc(
                    db,
                    'vendors',
                    id,
                    'menu',
                    itemId
                ),
                item
            )
        }
    }

    await batch.commit()
}