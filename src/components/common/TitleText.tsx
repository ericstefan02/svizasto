import {Text} from 'react-native';

interface TitleTextProps {
  text: string;
  textClassName?: string;
  className?: string;
}

const TitleText: React.FC<TitleTextProps> = ({
  text,
  textClassName = 'text-neutral-50',
  className = '',
}) => {
  return (
    <Text
      className={`${textClassName} ${className} text-[12px] font-bold leading-[150%] tracking-[2.4px] uppercase`}>
      {text}
    </Text>
  );
};

export default TitleText;
