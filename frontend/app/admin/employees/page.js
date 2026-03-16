'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, Plus, Search, Filter, Edit, Trash2, Eye,
  Crown, Shield, Mail, Phone, MapPin, Calendar,
  UserPlus, MoreVertical, Star, Award, Camera
} from 'lucide-react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'
import ProfilePictureUpload from '@/components/admin/ProfilePictureUpload'

const EmployeeManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [showProfileUpload, setShowProfileUpload] = useState(false)

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setEmployees([
          {
            id: 1,
            name: 'Prince Kumar',
            email: 'prince@frust.in',
            phone: '+91 98765 43210',
            role: 'Super Admin',
            department: 'Management',
            salary: 1500000,
            joinDate: '2024-01-01',
            status: 'active',
            profilePicture: '/api/placeholder/100/100',
            address: 'Bangalore, India',
            emergencyContact: '+91 98765 43211',
            skills: ['Leadership', 'Strategy', 'Product Management'],
            projects: 5,
            performance: 98
          },
          {
            id: 2,
            name: 'Priya Sharma',
            email: 'priya.sharma@frust.in',
            phone: '+91 98765 43212',
            role: 'Manager',
            department: 'Engineering',
            salary: 1200000,
            joinDate: '2024-01-15',
            status: 'active',
            profilePicture: null,
            address: 'Mumbai, India',
            emergencyContact: '+91 98765 43213',
            skills: ['React', 'Node.js', 'Team Management'],
            projects: 8,
            performance: 95
          },
          {
            id: 3,
            name: 'Rahul Verma',
            email: 'rahul.verma@frust.in',
            phone: '+91 98765 43214',
            role: 'Senior Developer',
            department: 'Engineering',
            salary: 900000,
            joinDate: '2024-02-01',
            status: 'active',
            profilePicture: '/api/placeholder/100/100',
            address: 'Delhi, India',
            emergencyContact: '+91 98765 43215',
            skills: ['Python', 'AI/ML', 'Backend Development'],
            projects: 12,
            performance: 92
          },
          {
            id: 4,
            name: 'Sneha Patel',
            email: 'sneha.patel@frust.in',
            phone: '+91 98765 43216',
            role: 'Marketing Manager',
            department: 'Marketing',
            salary: 800000,
            joinDate: '2024-02-10',
            status: 'on_leave',
            profilePicture: null,
            address: 'Ahmedabad, India',
            emergencyContact: '+91 98765 43217',
            skills: ['Digital Marketing', 'Content Strategy', 'Analytics'],
            projects: 6,
            performance: 88
          },
          {
            id: 5,
            name: 'Arjun Singh',
            email: 'arjun.singh@frust.in',
            phone: '+91 98765 43218',
            role: 'HR Manager',
            department: 'Human Resources',
            salary: 750000,
            joinDate: '2024-02-15',
            status: 'active',
            profilePicture: '/api/placeholder/100/100',
            address: 'Pune, India',
            emergencyContact: '+91 98765 43219',
            skills: ['Recruitment', 'Employee Relations', 'Policy Development'],
            projects: 4,
            performance: 90
          }
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error fetching employees:', error)
      setLoading(false)
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'Super Admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
      case 'Manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
      case 'Senior Developer': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      case 'Developer': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      case 'on_leave': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  const handleProfilePictureUpdate = (employeeId, newImageUrl) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === employeeId 
        ? { ...emp, profilePicture: newImageUrl }
        : emp
    ))
  }

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = filterRole === 'all' || employee.role === filterRole
    const matchesDepartment = filterDepartment === 'all' || employee.department === filterDepartment
    return matchesSearch && matchesRole && matchesDepartment
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader 
          onMenuClick={() => setSidebarOpen(true)}
          title="Employee Management"
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Employees ({filteredEmployees.length})
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your team members and their roles
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <UserPlus size={16} />
                <span>Add Manager</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
              >
                <Plus size={16} />
                <span>Add Employee</span>
              </motion.button>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search employees by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Role Filter */}
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Roles</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Manager">Manager</option>
                <option value="Senior Developer">Senior Developer</option>
                <option value="Developer">Developer</option>
                <option value="Marketing Manager">Marketing Manager</option>
                <option value="HR Manager">HR Manager</option>
              </select>

              {/* Department Filter */}
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Departments</option>
                <option value="Management">Management</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Sales">Sales</option>
              </select>
            </div>
          </div>

          {/* Employees Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEmployees.map((employee) => (
                <motion.div
                  key={employee.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Employee Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {/* Profile Picture */}
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                          {employee.profilePicture ? (
                            <img 
                              src={employee.profilePicture} 
                              alt={employee.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Users size={24} className="text-gray-400" />
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            setSelectedEmployee(employee)
                            setShowProfileUpload(true)
                          }}
                          className="absolute -bottom-1 -right-1 p-1 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700"
                        >
                          <Camera size={12} />
                        </motion.button>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {employee.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {employee.role === 'Super Admin' && (
                        <Crown size={16} className="text-purple-600" />
                      )}
                      {employee.role.includes('Manager') && (
                        <Shield size={16} className="text-blue-600" />
                      )}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <MoreVertical size={16} />
                      </motion.button>
                    </div>
                  </div>

                  {/* Employee Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(employee.role)}`}>
                        {employee.role}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                        {employee.status.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Phone size={14} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">{employee.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin size={14} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">{employee.address}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          Joined {new Date(employee.joinDate).getFullYear()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award size={14} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {employee.performance}% Performance
                        </span>
                      </div>
                    </div>

                    <div className="text-sm">
                      <p className="text-gray-600 dark:text-gray-400 mb-1">Skills:</p>
                      <div className="flex flex-wrap gap-1">
                        {employee.skills.slice(0, 3).map((skill, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                        {employee.skills.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs">
                            +{employee.skills.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Employee Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {employee.projects}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        ₹{(employee.salary / 100000).toFixed(1)}L
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Salary</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-1"
                    >
                      <Eye size={14} />
                      <span>View</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center space-x-1"
                    >
                      <Edit size={14} />
                      <span>Edit</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredEmployees.length === 0 && (
            <div className="text-center py-12">
              <Users size={64} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No employees found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {searchQuery ? 'Try adjusting your search or filters' : 'Get started by adding your first team member'}
              </p>
              {!searchQuery && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors inline-flex items-center space-x-2"
                >
                  <Plus size={20} />
                  <span>Add Your First Employee</span>
                </motion.button>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Profile Picture Upload Modal */}
      {showProfileUpload && selectedEmployee && (
        <ProfilePictureUpload
          isOpen={showProfileUpload}
          onClose={() => {
            setShowProfileUpload(false)
            setSelectedEmployee(null)
          }}
          employee={selectedEmployee}
          onImageUpdate={handleProfilePictureUpdate}
        />
      )}
    </div>
  )
}

export default EmployeeManagement