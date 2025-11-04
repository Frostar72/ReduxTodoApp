import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';

const reactotron = Reactotron.configure({ name: 'ReduxTodoApp' })
  .use(reactotronRedux())
  .connect();

export default reactotron;
