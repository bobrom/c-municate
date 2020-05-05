import { connect } from 'react-redux'
import { Home } from '../components/Home'
import { State } from '../store'


function mapStateToProps (state: State) {
  return {
    rooms: state.rooms.rooms,
  }
}

const mapDispatchToProps = {
}

export default connect(mapStateToProps, mapDispatchToProps)(Home)
