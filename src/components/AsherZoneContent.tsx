import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@bruceblay/materia-ui';
import { AsherZone, disableAsherZone } from '../modules/AsherZone';

function AsherZoneContent() {
  const navigate = useNavigate();

  useEffect(() => {
    AsherZone();
    return () => disableAsherZone();
  }, []);

  const exit = () => {
    disableAsherZone();
    navigate('/');
  };

  return (
    <Button className="page-exit-button" sound="cancel" onClick={exit}>
      exit the asher zone
    </Button>
  );
}

export default AsherZoneContent;
