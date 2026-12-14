import * as React from 'react';
import { SearchBox } from '@mapbox/search-js-react';
import { OutputAddress } from './interfaces/address';
import { MapboxResponse } from './interfaces/mapbox';
import { toAddress } from './toAddress';

export interface IAddressInputControlProps {
  mapboxKey: string,
  street: string,
  onAddressConfirmed: (address: OutputAddress) => void
}

const AddressControl = ({ mapboxKey, street, onAddressConfirmed } : IAddressInputControlProps) => {
  const [streetAddress, setAddress] = React.useState(street);

  const onAddressSelected = (d: MapboxResponse) => {
    const result = toAddress(d);

    onAddressConfirmed(result);
    setAddress(result.street);
  };
  
  return (
    <div style={{ padding: '1px'}}>
      <SearchBox 
        placeholder="Search address..." 
        accessToken={mapboxKey} 
        onRetrieve={onAddressSelected}
        value={streetAddress}
      />
    </div>
  );
}

export default AddressControl
