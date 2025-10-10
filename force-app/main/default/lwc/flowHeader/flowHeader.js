import { LightningElement, api } from 'lwc';

export default class FlowHeader extends LightningElement {
    @api leftText;
    @api centerText;
    @api rightText;
    @api iconName;
    @api title;
    @api titleIcon
    @api helpText;
}