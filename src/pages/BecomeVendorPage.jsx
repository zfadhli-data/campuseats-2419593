import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import {
    applyAsVendor,
    subscribeToMyVendor,
} from '../services/vendors.js'
import { Loading } from '../components/Status.jsx'

function BecomeVendorPage() {
    const { user } = useAuth()

    const {
        data: myVendor,
        loading,
    } = useSubscription(
        subscribeToMyVendor,
        [user?.uid]
    )

    const [values, setValues] =
        useState({
            name: '',
            location: '',
            openTime: '',
            closeTime: '',
        })

    const [error, setError] =
        useState('')

    if (loading) return <Loading />

    if (myVendor) {
        return myVendor.approved ? (
            <p>
                Approved. Go to your{' '}
                <Link to="/dashboard">
                    dashboard
                </Link>
                .
            </p>
        ) : (
            <p className="muted">
                Your application is
                waiting for an admin.
            </p>
        )
    }

    const handleChange = (e) =>
        setValues((prev) => ({
            ...prev,
            [e.target.name]:
                e.target.value,
        }))

    async function handleSubmit(e) {
        e.preventDefault()

        setError('')

        if (
            !values.name.trim() ||
            !values.location.trim() ||
            !values.openTime ||
            !values.closeTime
        ) {
            setError(
                'Please fill in all fields.'
            )
            return
        }

        if (
            values.closeTime <=
            values.openTime
        ) {
            setError(
                'Closing time must be later than opening time.'
            )
            return
        }

        try {
            await applyAsVendor(user, {
                name: values.name.trim(),
                location:
                    values.location.trim(),
                openHours:
                    `${values.openTime} - ${values.closeTime}`,
            })
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <form
            className="card form"
            onSubmit={handleSubmit}
        >
            <h2>
                Open a Shop on
                CampusEats
            </h2>

            <label htmlFor="name">
                Shop Name
            </label>

            <input
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
            />

            <label htmlFor="location">
                Location
            </label>

            <input
                id="location"
                name="location"
                value={values.location}
                onChange={handleChange}
            />

            <div className="time-row">

                <div className="time-group">
                    <label htmlFor="openTime">
                        Opening Time
                    </label>

                    <input
                        type="time"
                        id="openTime"
                        name="openTime"
                        value={values.openTime}
                        onChange={handleChange}
                    />
                </div>

                <div className="time-group">
                    <label htmlFor="closeTime">
                        Closing Time
                    </label>

                    <input
                        type="time"
                        id="closeTime"
                        name="closeTime"
                        value={values.closeTime}
                        min={values.openTime}
                        onChange={handleChange}
                    />
                </div>

            </div>

            {error && (
                <p
                    className="field-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="btn"
            >
                Apply
            </button>
        </form>
    )
}

export default BecomeVendorPage