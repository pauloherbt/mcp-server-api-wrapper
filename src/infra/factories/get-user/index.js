import GetUserCommand from '../../../domain/commands/get-user';

export default class GetUserFactory {
    create() {
        return new GetUserCommand();
    }
}