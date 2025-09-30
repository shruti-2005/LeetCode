const {createClient} = require('redis');


const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-13842.c264.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 13842
    }
});





module.exports = redisClient;