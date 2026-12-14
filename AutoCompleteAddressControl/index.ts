import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import AddressInputControl, { IAddressInputControlProps } from "./AddressControl";
import { OutputAddress } from "./interfaces/address";
import { mapboxKey } from "./mapboxKey";
type IControlContext = ComponentFramework.Context<IInputs>;

export class AutoCompleteAddressControl implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private container: HTMLDivElement;
	private notifyOutputChanged: () => void;
    private address: OutputAddress;
    private key?: string;  // undefined until read: the search box waits for it
    private context: IControlContext;

    constructor()
    {
    }

    public init(context: IControlContext, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container:HTMLDivElement): void
    {
        this.container = container;
		this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        mapboxKey(context.webAPI, context.parameters.mapboxApiKeyVariable.raw, context.parameters.mapboxApiKey.raw ?? "")
            .then(key => {
                this.key = key;
                this.renderControl(this.context);
            });
    }

    public updateView(context: IControlContext): void
    {
        this.context = context;
        this.renderControl(context);
    }

    private renderControl(context: IControlContext): void {
        if (this.key === undefined) {
            return;
        }
        const props: IAddressInputControlProps = {
            mapboxKey: this.key,
            street: context.parameters.street.raw ?? "",
            onAddressConfirmed: this.handleAddressConfirmation
        }

		ReactDOM.render(React.createElement(AddressInputControl, props), this.container);
	}

    private handleAddressConfirmation = (address: OutputAddress) => {
        this.address = address;
        this.notifyOutputChanged();
    }

    public getOutputs(): IOutputs
    {
        return {
            street : this.address.street,
            city: this.address.city,
            state: this.address.state,
            zipcode: this.address.zipcode,
            country: this.address.country
        };
    }

    public destroy(): void
    {
        ReactDOM.unmountComponentAtNode(this.container);
    }
}
