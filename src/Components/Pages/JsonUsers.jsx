import React from "react"
import { useJsonUserQuery } from "../app/Features/JsonUser"
import { Mail, MapPin, User } from "lucide-react" // optional icons for a modern touch

const JsonUsers = () => {
  const { data, isLoading, error } = useJsonUserQuery()
  const extraUsers = [
    {
      id: 999,
      name: "Salma Liaqat",
      email: "salma@example.com",
      address: { city: "Lahore" },
    },
    {
      id: 1000,
      name: "John Doe",
      email: "john@example.com",
      address: { city: "Karachi" },
    },
  ]


  if (isLoading) {
    return <p className="text-2xl text-center text-blue-500 mt-10">Loading users...</p>
  }

  if (error) {
    return <p className="text-2xl text-center text-red-500 mt-10">Something went wrong!</p>
  }
  const alluser= [...data, ...extraUsers]

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
        👥 User Profiles
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {alluser.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-14 h-14 flex items-center justify-center bg-blue-100 rounded-full text-blue-600 font-bold text-xl">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-500" />
                  {user.name}
                </h3>
                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="flex items-center text-gray-700">
                <Mail className="w-4 h-4 text-blue-500 mr-2" />
                {user.email}
              </p>
              <p className="flex items-center text-gray-700">
                <MapPin className="w-4 h-4 text-blue-500 mr-2" />
                {user.address.city}, {user.address.street}
              </p>
            </div>

            <div className="mt-4">
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 font-medium hover:underline"
              >
                🌐 Visit Website
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default JsonUsers
