import TitleGrid from '../components/TitleGrid/TitleGrid'
import { useMyList } from '../hooks/useMyList'

function MyList() {
  const { list } = useMyList()

  return (
    <div className="page">
      <h1 className="page__title">My List</h1>
      {list.length === 0 && <p className="page__title">You have not saved any titles yet.</p>}
      <TitleGrid items={list} />
    </div>
  )
}

export default MyList