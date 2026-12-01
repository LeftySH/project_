import { icons } from '../icons.js';
import SvgIcon from './SvgIcon.jsx';

// Кнопки «назад» и «вперёд» в заголовке окна. Если идти некуда, кнопка затемнена.
export default function NavButtons({ canBack, canForward, onBack, onForward }) {
  return (
    <>
      <button type="button" className={`win__btn${canBack ? '' : ' is-off'}`} onClick={onBack} disabled={!canBack} aria-label="Back">
        <SvgIcon icon={icons.back} />
      </button>
      <button type="button" className={`win__btn${canForward ? '' : ' is-off'}`} onClick={onForward} disabled={!canForward} aria-label="Forward">
        <SvgIcon icon={icons.next} />
      </button>
    </>
  );
}
