import React, { useState, useEffect } from 'react'
import axios from 'axios'

const useGetAllUsers = () => {
    const [allUsers, setAllUsers] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const getUsers = async () => {
            setLoading(true)
            try {
                const response = await axios.get(
                    "/api/user/allusers",
                     {
                        withCredentials: true   // ⭐ required for cookies
                    }
                    
                )

                setAllUsers(response.data)
                setLoading(false)

            } catch (error) {
                console.log("Error in useGetAllUsers:", error)
                setLoading(false)
            }
        }

        getUsers()
    }, [])

    return [allUsers, loading]
}

export default useGetAllUsers