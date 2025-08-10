export const handler = (factory)  => async (req, res) =>{
    const command = factory.create();

    const result = await command.execute()

    res.json(result);
}