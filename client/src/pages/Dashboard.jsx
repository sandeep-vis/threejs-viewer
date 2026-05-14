import {
  useEffect,
  useState,
} from "react"

import {
  useNavigate,
} from "react-router-dom"

import DashboardLayout from "../components/layout/DashboardLayout"

import UploadBox from "../components/upload/UploadBox"

import ModelsList from "../components/models/ModelsList"

import ModelViewer from "../three/ModelViewer"

import {
  getModels,
  uploadModel,
} from "../services/modelService"

const Dashboard = () => {
  const navigate =
    useNavigate()

  const [models, setModels] =
    useState([])

  const [selectedModel, setSelectedModel] =
    useState(null)

  const fetchModels = async () => {
    try {
      const data =
        await getModels()

      setModels(data)

      if (data.length > 0) {
        setSelectedModel(
          data[0].fileUrl
        )
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchModels()
  }, [])

  const uploadFile = async (
    e
  ) => {
    try {
      const file =
        e.target.files[0]

      const formData =
        new FormData()

      formData.append(
        "model",
        file
      )

      await uploadModel(
        formData
      )

      fetchModels()
    } catch (error) {
      console.log(error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(
      "token"
    )

    navigate("/")
  }

  return (
    <DashboardLayout
      handleLogout={
        handleLogout
      }
    >
      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-6
        "
      >
        <div className="space-y-6">
          <UploadBox
            uploadFile={
              uploadFile
            }
          />

          <ModelsList
            models={models}
            setSelectedModel={
              setSelectedModel
            }
          />
        </div>

        <div
          className="
          lg:col-span-2
          h-[750px]
          bg-slate-900
          rounded-3xl
          overflow-hidden
          border
          border-slate-700
          "
        >
          <ModelViewer
            selectedModel={
              selectedModel
            }
          />
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard