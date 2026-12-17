export interface AirlineHandoffLink {
  readonly institutionId: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly url: string;
  readonly category: string;
  readonly disclaimerRequired: boolean;
  readonly openedInNewTab: boolean;
  readonly active: boolean;
  readonly order: number;
}

export type AirlineAction =
  | 'Book Flight'
  | 'Manage Booking'
  | 'Check-In'
  | 'Baggage'
  | 'Loyalty'
  | 'Flight Status';

export interface AirlineHandoffContext {
  readonly institutionId: string;
  readonly userId: string;
  readonly action: AirlineAction;
  readonly returnContext: string;
  readonly consentCaptured: boolean;
}

export class AirlineHandoffService {
  private readonly links = new Map<string, AirlineHandoffLink>();

  configureHandoff(actorRole: string, institutionId: string, action: AirlineAction, url: string): AirlineHandoffLink {
    if (actorRole !== 'airline-admin' && actorRole !== 'institution-admin') {
      throw new TypeError('Airline handoff configuration requires an authorized administrator');
    }
    if (!institutionId.trim()) throw new TypeError('Airline institution id is required');
    if (!/^https:\/\//.test(url)) throw new TypeError('Airline handoff destination must use HTTPS');
    const link: AirlineHandoffLink = Object.freeze({
      institutionId,
      title: action,
      description: `Continue to the airline-owned ${action.toLowerCase()} system`,
      icon: 'plane',
      url,
      category: 'travel-leisure',
      disclaimerRequired: true,
      openedInNewTab: true,
      active: true,
      order: this.links.size,
    });
    this.links.set(`${institutionId}:${action}`, link);
    return link;
  }

  listHandoffs(institutionId: string): readonly AirlineHandoffLink[] {
    return Object.freeze([...this.links.values()].filter((link) => link.institutionId === institutionId && link.active));
  }

  initiate(context: AirlineHandoffContext): Readonly<{ href: string; returnContext: string; consentCaptured: true }> {
    const link = this.links.get(`${context.institutionId}:${context.action}`);
    if (!link?.active) throw new TypeError('Airline handoff is missing or inactive');
    if (!context.userId.trim()) throw new TypeError('One BidhaaLink person subject is required');
    if (!context.returnContext.startsWith('/')) throw new TypeError('Return context must be a platform-relative path');
    if (!context.consentCaptured) throw new TypeError('Handoff disclaimer consent is required');
    return Object.freeze({ href: link.url, returnContext: context.returnContext, consentCaptured: true });
  }
}
