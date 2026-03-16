'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, X, Camera, User, Crop, RotateCw, 
  Download, Trash2, Check, Image as ImageIcon
} from 'lucide-react'

const ProfilePictureUpload = ({ isOpen, onClose, employee, onImageUpdate }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUpload = () => {
    if (!selectedImage) return
    
    setUploading(true)
    
    // Simulate upload
    setTimeout(() => {
      onImageUpdate(employee.id, selectedImage)
      setUploading(false)
      onClose()
    }, 2000)
  }

  const removeCurrentImage = () => {
    onImageUpdate(employee.id, null)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Profile Picture
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {employee.name}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Current Image */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden mb-4">
                    {selectedImage ? (
                      <img 
                        src={selectedImage} 
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : employee.profilePicture ? (
                      <img 
                        src={employee.profilePicture} 
                        alt={employee.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User size={48} className="text-gray-400" />
                    )}
                  </div>
                  
                  {employee.profilePicture && !selectedImage && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={removeCurrentImage}
                      className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center space-x-1 mx-auto"
                    >
                      <Trash2 size={14} />
                      <span>Remove current photo</span>
                    </motion.button>
                  )}
                </div>

                {/* Upload Area */}
                <div
                  className={`
                    border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
                    ${dragActive 
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                    }
                  `}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  
                  {uploading ? (
                    <div className="space-y-4">
                      <div className="animate-spin mx-auto w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full"></div>
                      <p className="text-gray-600 dark:text-gray-400">Uploading...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Camera size={32} className="mx-auto text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedImage ? 'Change Photo' : 'Upload Photo'}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Drop image here or click to browse
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          JPG, PNG up to 5MB
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpload}
                  disabled={!selectedImage || uploading}
                  className={`
                    px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2
                    ${selectedImage && !uploading
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                    }
                  `}
                >
                  <Check size={16} />
                  <span>Save Photo</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ProfilePictureUpload