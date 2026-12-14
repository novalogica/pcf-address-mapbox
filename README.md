# Mapbox Auto-Complete Address Control

![](https://github.com/novalogica/pcf-address-mapbox/blob/main/screenshots/autocompleted_address.png)


## Usage

To use this control, you can add the custom control (for example) to "Address 1: Street 1".

Once the control is added, you need to provide the following fields:


| Property | Description    |
| :---:   | :---: |
| Field | Bounded field where the search bar will show - it can also be the street 1 |
| Street | The field where the street name will be stored and the bounded attribute   |
| City | The field where the city will be stored   |
| State | The field where the state will be stored   |
| Zipcode | The field where the zipcode will be stored   |
| Country | 	The field where the country will be stored   |
| Mapbox Api Key | Mapbox API Key (sign up and get it from https://www.mapbox.com/). Optional when an environment variable is named |
| Mapbox Api Key environment variable | Optional. Schema name of a text environment variable that holds the key, for example `nl_MapboxApiKey` |

### Keeping the key out of the form
Name an environment variable in **Mapbox Api Key environment variable** and leave **Mapbox Api Key** empty: the key then lives in the solution's environment variable, with one value per environment, and not in the form's source. The control reads the variable's current value, else its default value, else **Mapbox Api Key**.

Users need read access to the Environment Variable Definition and Environment Variable Value tables. Until the key is read, the search box is not shown.

A Mapbox public key (`pk.`) reaches the browser either way: restrict it to your environments' URLs in your Mapbox account.

### Test
    npm test



### Deploy
In order to deploy to your environment you'll need to run this commands: 
   #### 1. Create your authentication profile using the pac auth create command
      pac auth create --url https://xyz.crm.dynamics.com 

   #### 2. If you have previously created an authentication profile, you can view all the existing profiles using the pac auth list command
      pac auth list
   #### 3. To switch between the previously created authentication profiles, use the pac auth select command:
      pac auth select --index <index of the active profile>
   #### 4. Ensure that you have a valid connection and push the component
      pac pcf push -pp <your publisher prefix>
   
