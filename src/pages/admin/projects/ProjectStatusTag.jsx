import StatusTag from '../../../components/common/StatusTag.jsx'

// Thin wrapper around the shared StatusTag. The wrapper keeps the pill from
// stretching to the full width of a grid column inside the projects table.
function ProjectStatusTag({ status }) {
  return (
    <div className="justify-self-start">
      <StatusTag status={status} />
    </div>
  )
}

export default ProjectStatusTag
